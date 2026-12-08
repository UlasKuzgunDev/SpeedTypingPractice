// Rank scale based on net WPM.
// Source: commonly cited figures (average ≈ 40 WPM, professional 65-75, very fast 100+).
const RANKS = [
  { id: "snail",    min: 0,   animal: "🐌", tr: { name: "Salyangoz",  label: "Berbat" },       en: { name: "Snail",    label: "Awful" } },
  { id: "turtle",   min: 15,  animal: "🐢", tr: { name: "Kaplumbağa", label: "Kötü" },         en: { name: "Turtle",   label: "Poor" } },
  { id: "hedgehog", min: 25,  animal: "🦔", tr: { name: "Kirpi",      label: "Vasatın altı" }, en: { name: "Hedgehog", label: "Below average" } },
  { id: "cat",      min: 35,  animal: "🐈", tr: { name: "Kedi",       label: "Vasat" },        en: { name: "Cat",      label: "Average" } },
  { id: "fox",      min: 45,  animal: "🦊", tr: { name: "Tilki",      label: "Vasatın üstü" }, en: { name: "Fox",      label: "Above average" } },
  { id: "rabbit",   min: 55,  animal: "🐇", tr: { name: "Tavşan",     label: "İyi" },          en: { name: "Rabbit",   label: "Good" } },
  { id: "horse",    min: 70,  animal: "🐎", tr: { name: "At",         label: "Çok iyi" },      en: { name: "Horse",    label: "Very good" } },
  { id: "cheetah",  min: 85,  animal: "🐆", tr: { name: "Çita",       label: "Mükemmel" },     en: { name: "Cheetah",  label: "Excellent" } },
  { id: "falcon",   min: 100, animal: "🦅", tr: { name: "Şahin",      label: "Efsane" },       en: { name: "Falcon",   label: "Legendary" } },
];

const AVERAGE_WPM = 40;
const WPM_STD_DEV = 16;

// Rank name / label in the current UI language
const rankName = r => r[lang].name;
const rankLabel = r => r[lang].label;

function rankForWpm(wpm) {
  let result = RANKS[0];
  for (const r of RANKS) if (wpm >= r.min) result = r;
  return result;
}

// Approximate percentile of the user, assuming a normal distribution
function percentile(wpm) {
  const z = (wpm - AVERAGE_WPM) / (WPM_STD_DEV * Math.SQRT2);
  // erf approximation (Abramowitz-Stegun)
  const t = 1 / (1 + 0.3275911 * Math.abs(z));
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
  const erf = z >= 0 ? y : -y;
  return Math.round(Math.min(99, Math.max(1, 50 * (1 + erf))));
}
