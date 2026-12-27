/* Preview only: six colour options for the owner. Opens with ?tone=1..6, delete once one is chosen. */
export const TONES = [
  { name: "Слива", accent: "#772452", deep: "#5C1A3F", drop: "#AD598D", star: "#EEA94A", blush: "#F8E9F1", sand: "#F3E3EB", tab: "#DFC3D1", foot: "#351828" },
  { name: "Вишня", accent: "#8C2839", deep: "#6E1D2B", drop: "#C76F92", star: "#EEA94A", blush: "#FAECEC", sand: "#F5EADF", tab: "#E6D2BD", foot: "#33191D" },
  { name: "Смарагд", accent: "#005961", deep: "#00434A", drop: "#C76F92", star: "#EEA94A", blush: "#F9EAF0", sand: "#E3EEEC", tab: "#BFD8D4", foot: "#0E2F33" },
  { name: "Денім", accent: "#40537F", deep: "#303F63", drop: "#EE8474", star: "#8F87D0", blush: "#FBECEA", sand: "#E8ECF4", tab: "#C9D2E5", foot: "#212A40" },
  { name: "Бузок", accent: "#765BAA", deep: "#5D458C", drop: "#C76F92", star: "#FF9640", blush: "#F9E9F1", sand: "#EEEAF6", tab: "#D5CCEA", foot: "#2D2343" },
  { name: "Мокко", accent: "#5E413D", deep: "#472F2C", drop: "#AD1C42", star: "#EEA94A", blush: "#F9ECEB", sand: "#F1E8DF", tab: "#DDC9B8", foot: "#33221F" },
];
const asked = new URLSearchParams(location.search).get("tone");
let now = +(asked || sessionStorage.getItem("tone"));
const bar = document.createElement("div");
bar.style.cssText = "position:sticky;top:0;z-index:20;display:flex;justify-content:center;align-items:center;gap:6px;padding:7px 10px;background:#fff;box-shadow:0 2px 12px rgb(0 0 0/.14);font:500 14px/1 Figtree,sans-serif";
document.body.prepend(bar);
const source = fetch("/mark.svg").then((r) => r.text());
async function paint(n) {
  now = n;
  sessionStorage.setItem("tone", n);
  const t = TONES[n - 1];
  const vars = { "--bg": "#FDFBF8", "--blue": t.accent, "--blue-d": t.deep, "--red": t.accent, "--blush": t.blush, "--sand": t.sand, "--tab": t.tab, "--foot": t.foot };
  for (const k in vars) document.documentElement.style.setProperty(k, vars[k]);
  bar.innerHTML = TONES.map((x, i) => `<button type="button" data-n="${i + 1}" aria-label="${i + 1}. ${x.name}" aria-pressed="${i + 1 === n}" style="width:38px;height:38px;padding:0;border-radius:50%;border:3px solid ${i + 1 === n ? x.drop : "#fff"};background:${x.accent};color:#fff;cursor:pointer">${i + 1}</button>`).join("") + `<span style="min-width:62px;margin-left:4px">${t.name}</span>`;
  const svg = (await source).replaceAll("#D9392E", t.drop).replaceAll("#2459E6", t.star).replaceAll("#1B1919", t.foot);
  document.querySelector(".logo img").src = "data:image/svg+xml," + encodeURIComponent(svg);
}
bar.addEventListener("click", (e) => { const b = e.target.closest("[data-n]"); if (b) paint(+b.dataset.n); });
paint(now >= 1 && now <= 6 ? now : 1);
