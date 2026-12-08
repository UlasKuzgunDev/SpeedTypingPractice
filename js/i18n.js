// UI language (Turkish / English). The choice is kept in localStorage.
const TRANSLATIONS = {
  tr: {
    title: "Hızlı Yazma Pratiği",
    heading: "Hızlı Yazma Pratiği",
    tab_practice: "Antrenman",
    tab_stats: "İstatistikler",
    tab_storage: "Kayıt Dosyası",

    mode: "mod",
    mode_time: "süreli",
    mode_words: "kelime sayısı",
    target_time: "süre",
    target_words: "uzunluk",
    unit_sec: "sn",
    unit_words: "kelime",
    live_left: "sn kaldı",
    live_sec: "sn",
    live_words: "kelime",
    placeholder: "Buraya yaz…",
    restart: "Yeniden başlat",
    stop: "Bitir",
    hint: "Kelimeyi yazıp <kbd>boşluk</kbd> ile geç.",
    hint_stopped: "Yarıda bırakıldı, sonuç kaydedilmedi.",

    res_net: "Net WPM",
    res_raw: "Ham WPM",
    res_accuracy: "Doğruluk",
    res_words: "Doğru / Yanlış",
    res_time: "Süre",
    percent: "%{v}",
    duration_sec: "{v} sn",
    duration_min: "{m} dk {s} sn",
    comment_general: "Ortalama yazar dakikada {avg} kelime civarında yazıyor. Bu sonuçla yaklaşık <b>%{pct}</b>'lik kesimin önündesin.",
    comment_record: " Bu ayardaki en iyi sonucun, önceki rekor {prev} WPM idi.",
    comment_accuracy: " Doğruluk düşük kaldı. Biraz yavaşlayıp hatasız yazmak uzun vadede daha çok hız kazandırır.",
    saved_file: "{name} dosyasına kaydedildi.",
    saved_local: "Tarayıcıya kaydedildi. Dosyaya yazmak için Kayıt Dosyası sekmesine bak.",

    scale_title: "Derece ölçeği nasıl belirleniyor?",
    scale_text: "İnternetteki genel ölçümlere göre ortalama bir insan dakikada yaklaşık <b>40 kelime</b> (WPM) yazar; " +
      "profesyonel daktilograflar 65–75, çok hızlı yazanlar 100'ün üzerine çıkar. Bir \"kelime\" standart olarak " +
      "<b>5 karakter</b> (boşluk dahil) kabul edilir, böylece Türkçe'deki uzun kelimeler sonucu bozmaz. " +
      "Derece, yanlış kelimeler düşüldükten sonraki <b>Net WPM</b> değerine göre verilir.",

    filter: "Filtre:",
    filter_all: "Tüm testler",
    filter_time: "Süreli",
    filter_words: "Kelime sayısı",
    delete_all: "Tüm kayıtları sil",
    th_date: "Tarih",
    th_mode: "Mod",
    th_net: "Net WPM",
    th_raw: "Ham WPM",
    th_accuracy: "Doğruluk",
    th_words: "Doğru / Yanlış",
    th_time: "Süre",
    th_rank: "Derece",
    empty: "Henüz kayıtlı test yok. Antrenman sekmesinden bir test bitir!",
    row_mode_time: "{n} sn",
    row_mode_words: "{n} kelime",
    delete_record: "Bu kaydı sil",
    sum_total: "Toplam test",
    sum_best: "En iyi",
    sum_last10: "Son 10 ortalama",
    sum_accuracy: "Ortalama doğruluk",
    sum_practice: "Toplam pratik",
    sum_level: "Genel seviyen",
    confirm_delete_all: "Tüm istatistikler silinsin mi? Bu işlem geri alınamaz.",

    storage_title: "İstatistiklerin nereye kaydediliyor?",
    storage_supported: "İstatistikler bilgisayarında bir <b>JSON dosyasına</b> kaydedilir. Bir kez dosya seçmen yeterli; " +
      "sonraki açılışlarda tarayıcı yalnızca izin onayı ister. Önerilen yer: bu dosyanın yanındaki klasör.",
    file_create: "Yeni kayıt dosyası oluştur",
    file_open: "Var olan dosyayı aç",
    file_reconnect: "Dosyaya yeniden bağlan",
    file_disconnect: "Dosya bağlantısını kaldır",
    storage_unsupported: "Bu tarayıcı (ör. Firefox / Safari) web sayfalarının doğrudan dosyaya yazmasına izin vermiyor. " +
      "Bu yüzden veriler <b>tarayıcı hafızasında</b> tutuluyor. Dosya olarak saklamak için aşağıdan indirebilir, " +
      "daha sonra geri yükleyebilirsin. Otomatik dosya kaydı için Chrome, Edge, Brave veya Opera kullan.",
    manual_backup: "Elle yedekleme",
    json_export: "JSON olarak indir",
    json_import: "JSON içe aktar",

    status_connected: "İstatistikler <code>{name}</code> dosyasına kaydediliyor. ({n} test)",
    status_permission: "<code>{name}</code> dosyası hatırlanıyor ama tarayıcı yeniden izin istiyor. Şimdilik tarayıcı hafızasına kaydediliyor.",
    status_no_file: "Henüz bir kayıt dosyası seçilmedi; şimdilik tarayıcı hafızasına kaydediliyor. ({n} test)",
    status_local: "Tarayıcı hafızasına kaydediliyor. ({n} test)",
    notice_permission: "İstatistik dosyan (<b>{name}</b>) için tarayıcı izin bekliyor.",
    notice_allow: "izin ver",
    notice_choose: "İstatistiklerini bilgisayarına JSON dosyası olarak kaydetmek için bir dosya seç.",
    notice_choose_btn: "dosya seç",

    error_failed: "İşlem başarısız: ",
    imported: "{n} kayıt içe aktarıldı (aynı kayıtlar tekrar eklenmez).",
    error_invalid: "Geçersiz istatistik dosyası",
    error_write_permission: "Yazma izni verilmedi",
    error_permission: "İzin verilmedi",

    footer_note: "Sonuçlar yalnızca bu tarayıcıda ya da seçtiğin dosyada tutulur, başka bir yere gönderilmez.",
    date_locale: "tr-TR",
  },

  en: {
    title: "Speed Typing Practice",
    heading: "Speed Typing Practice",
    tab_practice: "Practice",
    tab_stats: "Statistics",
    tab_storage: "Save File",

    mode: "mode",
    mode_time: "timed",
    mode_words: "word count",
    target_time: "time",
    target_words: "length",
    unit_sec: "s",
    unit_words: "words",
    live_left: "s left",
    live_sec: "s",
    live_words: "words",
    placeholder: "Type here…",
    restart: "Restart",
    stop: "Stop",
    hint: "Type the word and press <kbd>space</kbd> to move on.",
    hint_stopped: "Stopped early, result not saved.",

    res_net: "Net WPM",
    res_raw: "Raw WPM",
    res_accuracy: "Accuracy",
    res_words: "Correct / Wrong",
    res_time: "Time",
    percent: "{v}%",
    duration_sec: "{v} s",
    duration_min: "{m} min {s} s",
    comment_general: "The average typist manages around {avg} words a minute. This puts you ahead of roughly <b>{pct}%</b> of people.",
    comment_record: " That is your best on this setting, the old record was {prev} WPM.",
    comment_accuracy: " Accuracy was low. Slowing down and typing cleanly pays off in speed over time.",
    saved_file: "Saved to {name}.",
    saved_local: "Saved in the browser. Use the Save File tab to write to a file.",

    scale_title: "How is the rank scale determined?",
    scale_text: "According to commonly cited measurements, the average person types about <b>40 words</b> per minute (WPM); " +
      "professional typists reach 65–75 and very fast typists go above 100. A \"word\" is standardized as " +
      "<b>5 characters</b> (including the space), so long words don't skew the result. " +
      "Your rank is based on <b>Net WPM</b>, after wrong words are discounted.",

    filter: "Filter:",
    filter_all: "All tests",
    filter_time: "Timed",
    filter_words: "Word count",
    delete_all: "Delete all records",
    th_date: "Date",
    th_mode: "Mode",
    th_net: "Net WPM",
    th_raw: "Raw WPM",
    th_accuracy: "Accuracy",
    th_words: "Correct / Wrong",
    th_time: "Time",
    th_rank: "Rank",
    empty: "No saved tests yet. Finish a test in the Practice tab!",
    row_mode_time: "{n} s",
    row_mode_words: "{n} words",
    delete_record: "Delete this record",
    sum_total: "Total tests",
    sum_best: "Best",
    sum_last10: "Last 10 average",
    sum_accuracy: "Average accuracy",
    sum_practice: "Total practice",
    sum_level: "Overall level",
    confirm_delete_all: "Delete all statistics? This cannot be undone.",

    storage_title: "Where are your statistics saved?",
    storage_supported: "Statistics are saved to a <b>JSON file</b> on your computer. You only need to pick the file once; " +
      "on later visits the browser just asks for permission. Suggested location: the folder next to this file.",
    file_create: "Create new save file",
    file_open: "Open existing file",
    file_reconnect: "Reconnect to file",
    file_disconnect: "Disconnect file",
    storage_unsupported: "This browser (e.g. Firefox / Safari) does not let web pages write directly to files, " +
      "so data is kept in <b>browser storage</b>. You can download it as a file below and import it again later. " +
      "For automatic file saving, use Chrome, Edge, Brave or Opera.",
    manual_backup: "Manual backup",
    json_export: "Download as JSON",
    json_import: "Import JSON",

    status_connected: "Statistics are being saved to <code>{name}</code>. ({n} tests)",
    status_permission: "The file <code>{name}</code> is remembered, but the browser needs permission again. Saving to browser storage for now.",
    status_no_file: "No save file chosen yet; saving to browser storage for now. ({n} tests)",
    status_local: "Saving to browser storage. ({n} tests)",
    notice_permission: "The browser is waiting for permission to use your statistics file (<b>{name}</b>).",
    notice_allow: "allow",
    notice_choose: "Choose a file to save your statistics on your computer as JSON.",
    notice_choose_btn: "choose file",

    error_failed: "Operation failed: ",
    imported: "{n} records imported (duplicates are skipped).",
    error_invalid: "Invalid statistics file",
    error_write_permission: "Write permission was not granted",
    error_permission: "Permission was not granted",

    footer_note: "Results stay in this browser or in the file you pick. Nothing is sent anywhere.",
    date_locale: "en-US",
  },
};

const LANG_KEY = "speedTyping.lang";
const LEGACY_LANG_KEY = "hizliYazma.dil"; // key used by earlier versions

let lang = (() => {
  try {
    const saved = localStorage.getItem(LANG_KEY) ?? localStorage.getItem(LEGACY_LANG_KEY);
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch { /* ignore */ }
  return (navigator.language || "").toLowerCase().startsWith("en") ? "en" : "tr";
})();

// Translate: t("key", { name: value })
function t(key, vars) {
  let text = TRANSLATIONS[lang][key] ?? TRANSLATIONS.tr[key] ?? key;
  if (vars) for (const name in vars) text = text.split(`{${name}}`).join(vars[name]);
  return text;
}

function setLang(next) {
  if (!TRANSLATIONS[next]) return;
  lang = next;
  try { localStorage.setItem(LANG_KEY, next); } catch { /* ignore */ }
}

// Fill the static page text in the current language
function applyStaticTranslations() {
  document.documentElement.lang = lang;
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll(".lang-option").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
}
