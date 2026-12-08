// ---------- Helpers ----------
const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];

const TARGETS = {
  time: [15, 30, 60, 120],
  words: [10, 25, 50, 100],
};

const settings = { mode: "time", target: 30 };

let test = null;     // state of the current test
let ticker = null;   // setInterval id

function randomWords(n) {
  const list = WORDS[lang];
  const result = [];
  for (let i = 0; i < n; i++) {
    let w;
    do { w = list[Math.floor(Math.random() * list.length)]; } while (w === result[i - 1]);
    result.push(w);
  }
  return result;
}

function formatDuration(sec) {
  if (sec < 60) return t("duration_sec", { v: sec.toFixed(1) });
  return t("duration_min", { m: Math.floor(sec / 60), s: Math.round(sec % 60) });
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// ---------- Tabs ----------
$$(".tab").forEach(b => b.addEventListener("click", () => openTab(b.dataset.tab)));

function openTab(name) {
  $$(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
  $$(".panel").forEach(p => p.classList.toggle("active", p.id === name));
  if (name === "stats") renderHistory();
  if (name === "practice") $("#input").focus();
}

// ---------- Settings ----------
$$(".option[data-mode]").forEach(b => b.addEventListener("click", () => {
  settings.mode = b.dataset.mode;
  settings.target = settings.mode === "time" ? 30 : 25;
  $$(".option[data-mode]").forEach(x => x.classList.toggle("active", x === b));
  renderTargets();
  setupTest();
}));

function renderTargets() {
  const group = $("#target-group");
  const isTime = settings.mode === "time";
  const unit = isTime ? t("unit_sec") : t("unit_words");
  group.innerHTML = `<span class="setting-label">${isTime ? t("target_time") : t("target_words")}</span>` +
    TARGETS[settings.mode].map(n =>
      `<button class="option${n === settings.target ? " active" : ""}" data-target="${n}">${n}<span class="unit"> ${unit}</span></button>`
    ).join("");
  group.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    settings.target = Number(b.dataset.target);
    renderTargets();
    setupTest();
  }));
}

// ---------- Test ----------
function setupTest() {
  clearInterval(ticker);
  const wordCount = settings.mode === "words" ? settings.target : 200;
  test = {
    mode: settings.mode,
    target: settings.target,
    words: randomWords(wordCount),
    results: [],          // true/false per word
    typed: [],            // typed text per word
    index: 0,
    startedAt: null,
    finished: false,
    correctKeys: 0,
    wrongKeys: 0,
    previousValue: "",    // previous input value (to find newly typed characters)
  };
  renderWords();
  const input = $("#input");
  input.value = "";
  input.disabled = false;
  input.focus();
  $("#stop-btn").disabled = true;
  $("#hint").innerHTML = t("hint");
  $("#result").classList.add("hidden");
  updateLive();
}

function renderWords() {
  $("#words").innerHTML = test.words
    .map((w, i) => `<span class="word${i === 0 ? " current" : ""}" data-i="${i}">${w}</span>`).join("");
  $("#words").style.transform = "";
}

function wordSpan(i) { return $("#words").children[i]; }

function scrollWords() {
  const span = wordSpan(test.index);
  if (!span) return;
  const lineHeight = span.offsetHeight || 40;
  const top = span.offsetTop - $("#words").firstElementChild.offsetTop;
  const offset = Math.max(0, top - lineHeight);
  $("#words").style.transform = `translateY(-${offset}px)`;
}

function elapsed() {
  if (!test.startedAt) return 0;
  return (performance.now() - test.startedAt) / 1000;
}

function computeStats(duration) {
  let correctChars = 0, allChars = 0, correctWords = 0, wrongWords = 0;
  test.results.forEach((ok, i) => {
    allChars += test.typed[i].length + 1; // +1 for the space
    if (ok) { correctWords++; correctChars += test.words[i].length + 1; }
    else wrongWords++;
  });
  const minutes = Math.max(duration, 0.001) / 60;
  const keys = test.correctKeys + test.wrongKeys;
  return {
    wpm: Math.round(correctChars / 5 / minutes),
    rawWpm: Math.round(allChars / 5 / minutes),
    accuracy: keys ? Math.round((test.correctKeys / keys) * 1000) / 10 : 0,
    correctWords, wrongWords,
  };
}

function updateLive() {
  const sec = elapsed();
  if (test.mode === "time") {
    $("#live-time").textContent = Math.max(0, Math.ceil(test.target - sec));
    $("#live-time-label").textContent = t("live_left");
  } else {
    $("#live-time").textContent = sec.toFixed(1);
    $("#live-time-label").textContent = t("live_sec");
  }
  $("#live-wpm").textContent = sec > 1 ? computeStats(sec).wpm : 0;
  $("#live-progress").textContent = test.mode === "words"
    ? `${test.index}/${test.target}` : test.results.filter(Boolean).length;
}

function start() {
  test.startedAt = performance.now();
  $("#stop-btn").disabled = false;
  ticker = setInterval(() => {
    if (test.mode === "time" && elapsed() >= test.target) finish();
    else updateLive();
  }, 100);
}

function submitWord(typed) {
  const i = test.index;
  const ok = typed === test.words[i];
  test.results.push(ok);
  test.typed.push(typed);
  // the space key counts as correct if the word was correct, wrong otherwise
  if (ok) test.correctKeys++; else test.wrongKeys++;

  const span = wordSpan(i);
  span.classList.remove("current", "error");
  span.classList.add(ok ? "correct" : "incorrect");

  test.index++;
  if (test.mode === "words" && test.index >= test.target) return finish();

  // in timed mode, append more words as we get close to the end
  if (test.mode === "time" && test.words.length - test.index < 40) {
    const more = randomWords(100);
    const first = test.words.length;
    test.words.push(...more);
    $("#words").insertAdjacentHTML("beforeend",
      more.map((w, j) => `<span class="word" data-i="${first + j}">${w}</span>`).join(""));
  }
  wordSpan(test.index).classList.add("current");
  scrollWords();
}

$("#input").addEventListener("input", e => {
  if (!test || test.finished) return;
  const input = e.target;
  if (!test.startedAt && input.value.trim()) start();

  const target = test.words[test.index];

  // Count newly typed characters as correct/wrong by comparing with the previous value, so that
  // mobile keyboards that send a word in chunks (composition) are counted correctly too.
  const prev = test.previousValue;
  if (input.value.length > prev.length && input.value.startsWith(prev)) {
    [...input.value.slice(prev.length)].forEach((c, j) => {
      if (c === " ") return;
      if (target[prev.length + j] === c) test.correctKeys++; else test.wrongKeys++;
    });
  }
  test.previousValue = input.value;

  if (input.value.includes(" ")) {
    const typed = input.value.split(" ")[0];
    input.value = "";
    test.previousValue = "";
    if (typed) submitWord(typed);
    else return;
  } else {
    wordSpan(test.index).classList.toggle("error", !target.startsWith(input.value));
    // in word-count mode, finish as soon as the last word is typed correctly
    if (test.mode === "words" && test.index === test.target - 1 && input.value === target) {
      input.value = "";
      test.previousValue = "";
      submitWord(target);
      return;
    }
  }
  updateLive();
});

$("#restart-btn").addEventListener("click", setupTest);

// Stop: abandons the test; no result is shown or saved.
$("#stop-btn").addEventListener("click", () => {
  if (!test || test.finished || !test.startedAt) return;
  test.finished = true;
  clearInterval(ticker);
  $("#input").value = "";
  $("#input").disabled = true;
  $("#stop-btn").disabled = true;
  $("#hint").textContent = t("hint_stopped");
});

async function finish() {
  if (test.finished) return;
  test.finished = true;
  clearInterval(ticker);
  $("#stop-btn").disabled = true;
  const duration = test.mode === "time" ? test.target : elapsed();
  const s = computeStats(duration);
  const rank = rankForWpm(s.wpm);
  $("#input").disabled = true;
  updateLive();
  if (test.mode === "time") $("#live-time").textContent = 0;

  const record = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date: new Date().toISOString(),
    mode: test.mode,
    target: test.target,
    lang,
    durationSec: Math.round(duration * 10) / 10,
    wpm: s.wpm,
    rawWpm: s.rawWpm,
    accuracy: s.accuracy,
    correctWords: s.correctWords,
    wrongWords: s.wrongWords,
    rank: rank.id,
  };

  showResult(record, rank);
  const savedToFile = await StatsStore.add(record);
  $("#result-saved").textContent = savedToFile
    ? t("saved_file", { name: StatsStore.status().fileName })
    : t("saved_local");
}

function showResult(r, rank) {
  $("#result-animal").textContent = rank.animal;
  $("#result-rank-name").textContent = rankName(rank);
  $("#result-rank-label").textContent = rankLabel(rank);
  $("#res-wpm").textContent = r.wpm;
  $("#res-raw").textContent = r.rawWpm;
  $("#res-accuracy").textContent = t("percent", { v: r.accuracy });
  $("#res-words").textContent = `${r.correctWords} / ${r.wrongWords}`;
  $("#res-time").textContent = formatDuration(r.durationSec);

  const previous = StatsStore.tests().filter(x => x.mode === r.mode && x.target === r.target);
  const best = previous.reduce((m, x) => Math.max(m, x.wpm), 0);

  let comment = t("comment_general", { avg: AVERAGE_WPM, pct: percentile(r.wpm) });
  if (previous.length && r.wpm > best) comment += t("comment_record", { prev: best });
  if (r.accuracy < 85 && r.correctWords + r.wrongWords > 0) comment += t("comment_accuracy");
  $("#result-comment").innerHTML = comment;
  $("#result-saved").textContent = "";

  renderScale(rank);
  $("#result").classList.remove("hidden");
}

function renderScale(selected) {
  $("#scale-table").innerHTML = RANKS.map((r, i) => {
    const range = RANKS[i + 1] ? `${r.min}–${RANKS[i + 1].min - 1}` : `${r.min}+`;
    return `<tr class="${r === selected ? "selected" : ""}"><td>${r.animal} ${rankName(r)}</td><td>${rankLabel(r)}</td><td>${range} WPM</td></tr>`;
  }).join("");
}

// ---------- History table ----------
$("#filter").addEventListener("change", renderHistory);

function renderHistory() {
  const filter = $("#filter").value;
  const list = StatsStore.tests().filter(x => filter === "all" || x.mode === filter).slice().reverse();

  $("#empty-message").classList.toggle("hidden", list.length > 0);
  $("#history-body").innerHTML = list.map(rec => {
    const rank = RANKS.find(r => r.id === rec.rank) || rankForWpm(rec.wpm);
    const date = new Date(rec.date).toLocaleString(t("date_locale"), { dateStyle: "short", timeStyle: "short" });
    const mode = t(rec.mode === "time" ? "row_mode_time" : "row_mode_words", { n: rec.target });
    return `<tr>
      <td>${date}</td><td>${mode}</td>
      <td class="num"><b>${rec.wpm}</b></td><td class="num">${rec.rawWpm}</td>
      <td class="num">${t("percent", { v: rec.accuracy })}</td><td class="num">${rec.correctWords} / ${rec.wrongWords}</td>
      <td class="num">${formatDuration(rec.durationSec)}</td>
      <td>${rank.animal} ${escapeHtml(rankName(rank))} <small>(${escapeHtml(rankLabel(rank))})</small></td>
      <td><button class="delete-btn" data-id="${escapeHtml(rec.id)}" title="${t("delete_record")}">✕</button></td>
    </tr>`;
  }).join("");

  $$("#history-body .delete-btn").forEach(b => b.addEventListener("click", async () => {
    await StatsStore.remove(b.dataset.id);
    renderHistory();
  }));

  renderSummary(list);
}

function renderSummary(list) {
  if (!list.length) { $("#summary").innerHTML = ""; return; }
  const avg = a => a.reduce((s, x) => s + x, 0) / a.length;
  const best = list.reduce((m, x) => (x.wpm > m.wpm ? x : m), list[0]);
  const last10 = list.slice(0, 10);
  const totalSec = list.reduce((s, x) => s + x.durationSec, 0);
  const last10Avg = Math.round(avg(last10.map(x => x.wpm)));
  const level = rankForWpm(last10Avg);
  const item = (label, value) => `<div><span>${label}</span><b>${value}</b></div>`;
  $("#summary").innerHTML =
    item(t("sum_best"), `${best.wpm} WPM`) +
    item(t("sum_last10"), `${last10Avg} WPM`) +
    item(t("sum_accuracy"), t("percent", { v: avg(list.map(x => x.accuracy)).toFixed(1) })) +
    item(t("sum_total"), list.length) +
    item(t("sum_practice"), formatDuration(totalSec)) +
    item(t("sum_level"), `${level.animal} ${rankName(level)}`);
}

$("#delete-all").addEventListener("click", async () => {
  if (!StatsStore.tests().length) return;
  if (!confirm(t("confirm_delete_all"))) return;
  await StatsStore.clear();
  renderHistory();
});

// ---------- Save file ----------
async function safely(fn) {
  try { await fn(); }
  catch (err) {
    if (err && err.name === "AbortError") return; // user closed the picker
    alert(t("error_failed") + (err.message || err));
  }
}

$("#file-create").addEventListener("click", () => safely(() => StatsStore.createFile()));
$("#file-open").addEventListener("click", () => safely(() => StatsStore.openFile()));
$("#file-reconnect").addEventListener("click", () => safely(() => StatsStore.reconnect()));
$("#file-disconnect").addEventListener("click", () => safely(() => StatsStore.disconnect()));
$("#json-export").addEventListener("click", () => StatsStore.exportJson());
$("#json-import").addEventListener("change", e => safely(async () => {
  const file = e.target.files[0];
  if (!file) return;
  const n = await StatsStore.importJson(file);
  alert(t("imported", { n }));
  e.target.value = "";
  renderHistory();
}));

StatsStore.subscribe(renderStorageStatus);

function renderStorageStatus(s) {
  $("#fs-supported").classList.toggle("hidden", !s.fileSupported);
  $("#fs-unsupported").classList.toggle("hidden", s.fileSupported);
  $("#file-reconnect").classList.toggle("hidden", !s.awaitingPermission);
  $("#file-disconnect").classList.toggle("hidden", !s.fileName);

  let text;
  if (s.fileConnected) text = t("status_connected", { name: escapeHtml(s.fileName), n: s.testCount });
  else if (s.awaitingPermission) text = t("status_permission", { name: escapeHtml(s.fileName) });
  else if (s.fileSupported) text = t("status_no_file", { n: s.testCount });
  else text = t("status_local", { n: s.testCount });
  $("#storage-status").innerHTML = text;

  // notice bar under the header
  const notice = $("#storage-notice");
  if (s.awaitingPermission) {
    notice.innerHTML = `<span>${t("notice_permission", { name: escapeHtml(s.fileName) })}</span>
      <button class="btn btn-small" id="notice-allow">${t("notice_allow")}</button>`;
    notice.classList.remove("hidden");
    $("#notice-allow").addEventListener("click", () => safely(() => StatsStore.reconnect()));
  } else if (s.fileSupported && !s.fileName) {
    notice.innerHTML = `<span>${t("notice_choose")}</span>
      <button class="btn btn-small" id="notice-choose">${t("notice_choose_btn")}</button>`;
    notice.classList.remove("hidden");
    $("#notice-choose").addEventListener("click", () => openTab("storage"));
  } else {
    notice.classList.add("hidden");
  }

  if ($("#stats").classList.contains("active")) renderHistory();
}

// ---------- Language ----------
$$(".lang-option").forEach(b => b.addEventListener("click", () => {
  if (b.dataset.lang === lang) return;
  setLang(b.dataset.lang);
  applyStaticTranslations();
  renderTargets();
  renderScale(null);
  setupTest();            // load words in the new language
  renderStorageStatus(StatsStore.status());
  renderHistory();
}));

// ---------- Startup ----------
applyStaticTranslations();
renderTargets();
renderScale(null);
setupTest();
StatsStore.init();
