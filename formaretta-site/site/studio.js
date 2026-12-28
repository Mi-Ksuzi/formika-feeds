import { queryItems } from "/js/wix/items.js";
import { imgSrc } from "/js/wix/media.js";

export const I = JSON.parse(document.getElementById("i18n").textContent);
const T = I.t;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const query = new URLSearchParams(location.search);
const slug = I.slug || query.get("slug") || "";
const GB = [[/mold/g, "mould"], [/Mold(?! Atelier)/g, "Mould"], [/candies/g, "sweets"], [/Candies/g, "Sweets"], [/candy/g, "sweet"], [/Candy/g, "Sweet"], [/\bcenter(?! ?[;"])/g, "centre"], [/jewelry/g, "jewellery"], [/-liter/g, "-litre"]];
const mould = (s) => (I.gb ? GB.reduce((t, [a, b]) => t.replace(a, b), s) : s);

export function esc(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const inch = (cm) => String(+(cm / 2.54).toFixed(1));
// Centimetres inside a sentence get inches beside them on the international pages.
const inches = (s) => (I.x || I.gb ? s : s.replace(/(?:(\d+(?:\.\d+)?) to )?(\d+(?:\.\d+)?) cm\b(?! \()/g, (m, a, b) => `${m} (${a ? inch(a) + " to " : ""}${inch(b)} in)`));
const tr = (it, f) => { const s = mould((I.x && it[f + I.x]) || it[f] || ""); return f === "title" ? s : inches(s); };
// Molds and collections have pages of their own; a row added after the last build opens through ?slug=.
const url = (page, params) => (params && params.slug && I.have.includes(page + "-" + params.slug) ? "/" + I.pre + page + "-" + params.slug + ".html" : "/" + I.pre + page + ".html" + (params ? "?" + new URLSearchParams(params) : ""));
const pic = (src, w, h, alt, now) => (src ? `<img src="${esc(imgSrc(src, w, h))}" alt="${esc(alt)}"${now ? "" : ' loading="lazy"'} draggable="false">` : "");
// The page already holds this content; it is replaced only when the tables have changed since.
const put = (el, html) => { const t = document.createElement("template"); t.innerHTML = html; if (t.innerHTML !== el.innerHTML) el.innerHTML = html; };
const load = (name, limit) => queryItems(name, { filters: [], sort: [{ field: "order", direction: "asc" }], limit: limit || 50 }).then((r) => r.items);
const count = (n) => n + " " + T.noun[n === 1 ? 0 : 1];
const btn = (text, href, cls) => `<a class="${cls || "btn"}" href="${esc(href)}">${esc(text)}</a>`;
const priceOf = (what, text, cls) => btn(text || T.price, url("wholesale", { mold: what }), cls);

// Molds and collections are read once per page.
let data;
const catalog = () => (data ||= Promise.all([load("MoldCollections"), load("Molds", 100)]).then(([cols, molds]) => {
  if (I.x === "De") cols.sort((a, b) => (a.orderDe || a.order) - (b.orderDe || b.order));
  const all = cols.map((c) => ({ c, title: tr(c, "title"), molds: molds.filter((m) => m.collection === c.slug) }));
  return { all, molds: all.flatMap((x) => x.molds) };
}));

/* Saved molds stay in this browser; the list travels in the link. */
const KEY = "formaretta-saved";
let saved = [];
try { saved = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { saved = []; }
if ($("[data-saved]") && query.get("m")) saved = [...new Set([...saved, ...query.get("m").split(",")])];
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* private mode: kept until the page closes */ } };
const heart = (it) => `<button class="heart" type="button" data-fav="${esc(it.slug)}" aria-pressed="${saved.includes(it.slug)}" aria-label="${esc(T.save + ": " + tr(it, "title"))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3C5.4 15.6 3 12.3 3 8.9 3 6.2 5.1 4.2 7.6 4.2c1.8 0 3.4 1 4.4 2.7 1-1.7 2.6-2.7 4.4-2.7 2.5 0 4.6 2 4.6 4.7 0 3.4-2.4 6.7-9 11.4Z"/></svg></button>`;
function marks() {
  $$("[data-fav]").forEach((b) => b.setAttribute("aria-pressed", saved.includes(b.dataset.fav)));
  $$("[data-count]").forEach((n) => { n.textContent = saved.length || ""; });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-fav]");
  if (!b) return;
  const s = b.dataset.fav;
  saved = saved.includes(s) ? saved.filter((x) => x !== s) : [...saved, s];
  keep();
  marks();
  if ($("[data-saved]")) savedList($("[data-saved]"));
});

const card = (it) => `<div class="card"><a href="${url("mold", { slug: it.slug })}" data-mold="${esc(it.slug)}">${pic(it.photo, 600, 600, tr(it, "title"))}<strong>${esc(tr(it, "title"))}</strong><span>${esc(tr(it, "summary"))}</span></a>${heart(it)}</div>`;
/* Measures by country. The table holds "8 × 2.3 × 2 cm (3.1 × 0.9 × 0.8 in) each" and "About 25 g (0.9 oz)".
   International: inches and ounces first. United Kingdom: centimetres and grams first. Germany and France: metric only. */
const REST = { De: { each: " je Stück", "for both": " für beide", "for all three": " für alle drei" }, Fr: { each: " chacune", "for both": " pour les deux", "for all three": " pour les trois" } };
function measure(v) {
  const [, lead, metric, imperial, rest] = (v || "").match(/^(About )?(.*?) \(([^)]*)\)(.*)$/) || [];
  if (!metric) return v;
  const m = metric.replace(/ cm (?:long|across|high|wide), /g, " × ").replace(/ (?:long|across|high|wide)$/, "");
  if (I.x) return (lead ? "≈ " : "") + m.replace(/(\d)\.(\d)/g, "$1,$2") + (REST[I.x][rest.trim()] || "");
  return (lead || "") + (I.gb ? `${m} (${imperial})` : `${imperial} (${m})`) + rest;
}
const size = (it) => measure(it.size);

/* One mold: the same view in the pop-up and on its own page. */
function moldView(it, tag) {
  const title = tr(it, "title");
  const photos = [it.photo, it.photo2, it.photo3, it.photo4].filter(Boolean);
  const spec = [[T.size, size(it)], [T.cav, it.cavities], [T.resin, measure(it.resin)], [T.mat, T.matv], [T.cast, it.plaster ? T.castP : T.castR], ["SKU", it.sku]]
    .filter((r) => r[1]).map((r) => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join("");
  return `<div class="detail"><div class="shots"><img class="big" src="${esc(imgSrc(photos[0], 1000, 1000))}" alt="${esc(title)}">${photos.length > 1 ? `<div class="thumbs">${photos.map((p, i) => `<button type="button" aria-label="${T.photo} ${i + 1}" aria-pressed="${i === 0}" data-p="${esc(p)}"><img src="${esc(imgSrc(p, 300, 300))}" alt="${esc(title + ", " + (i + 1))}"></button>`).join("")}</div>` : ""}</div>
<div><${tag} class="name">${esc(title)}</${tag}><p class="lead">${esc(tr(it, "note") || tr(it, "summary"))}</p><dl class="spec">${spec}</dl><div class="acts">${priceOf(title + " (" + it.sku + ")")}${it.faire ? `<a class="more" href="${esc(it.faire)}" rel="noopener">${T.faire}</a>` : ""}${it.etsy ? `<a class="more" href="${esc(it.etsy)}" rel="noopener">${T.etsy}</a>` : ""}<span class="keep">${heart(it)}<span aria-hidden="true">${T.save}</span></span></div></div></div>`;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-p]");
  if (!b) return;
  const box = b.closest(".shots");
  $(".big", box).src = imgSrc(b.dataset.p, 1000, 1000);
  $$("[data-p]", box).forEach((x) => x.setAttribute("aria-pressed", x === b));
});
const pop = document.createElement("dialog");
pop.className = "pop";
document.body.append(pop);
pop.addEventListener("click", (e) => { if (e.target === pop || e.target.closest("[data-close]")) pop.close(); });
document.addEventListener("click", async (e) => {
  const a = e.target.closest("a[data-mold]");
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const it = (await catalog()).molds.find((m) => m.slug === a.dataset.mold);
  pop.setAttribute("aria-label", tr(it, "title"));
  pop.innerHTML = `<div class="sheet"><button class="x" type="button" data-close aria-label="${T.close}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>${moldView(it, "h2")}</div>`;
  pop.showModal();
  pop.scrollTop = 0;
});

/* Floating carousel: cards turn in the air, swipe or use the arrows. */
function carousel(el, list) {
  if (!list.length) return;
  const n = list.length;
  const html = `<div class="stage">${list.map(({ c, title, molds }, i) => `<a class="fly" href="${url("collection", { slug: c.slug })}" data-i="${i}" draggable="false"><span class="float">${pic(c.cover, 700, 860, title)}<span class="cap"><strong>${esc(title)}</strong>${count(molds.length)}</span></span></a>`).join("")}</div>${n > 1 ? `<div class="turn"><button type="button" data-step="-1" aria-label="${T.prev}"></button><span aria-live="polite"></span><button type="button" data-step="1" aria-label="${T.next}"></button></div>` : ""}`;
  const t = document.createElement("template"), sign = (r) => $$(".fly", r).map((a) => a.getAttribute("href") + a.textContent + $("img", a)?.getAttribute("src")).join();
  t.innerHTML = html;
  if (sign(t.content) !== sign(el)) el.innerHTML = html;
  const stage = $(".stage", el), cards = $$(".fly", el);
  let at = 0, from = null, moved = false;
  const place = (d) => {
    cards.forEach((a, i) => {
      let o = i - at - d;
      if (n > 2) o = ((o % n) + n + n / 2) % n - n / 2;
      const m = Math.abs(o), s = Math.sign(o), k = Math.min(m, 1);
      a.style.transform = `translate(-50%,0) translateX(${s * (k * 62 + Math.max(0, m - 1) * 30)}%) translateZ(${-150 * m}px) rotateY(${-s * k * 34}deg) rotateZ(${s * k * 2.5}deg)`;
      a.style.zIndex = 10 - Math.round(m * 2);
      a.style.opacity = m > 1.6 ? 0 : 1 - 0.25 * k;
      const front = Math.round(m) === 0;
      a.tabIndex = front ? 0 : -1;
      a.classList.toggle("front", front);
    });
    const live = $(".turn span", el);
    if (live && !d) live.textContent = `${at + 1} / ${n}`;
  };
  const go = (step) => { at = n > 2 ? (at + step + n) % n : Math.max(0, Math.min(n - 1, at + step)); place(0); };
  stage.addEventListener("pointerdown", (e) => { from = e.clientX; moved = false; });
  addEventListener("pointermove", (e) => {
    if (from === null) return;
    const dx = e.clientX - from;
    if (Math.abs(dx) > 8) { moved = true; stage.classList.add("drag"); }
    if (moved) place(Math.max(-1, Math.min(1, -dx / (cards[0].offsetWidth * 0.9))));
  });
  const end = (e) => {
    if (from === null) return;
    const dx = e.clientX - from;
    from = null;
    stage.classList.remove("drag");
    if (moved && Math.abs(dx) > 36) go(dx < 0 ? 1 : -1); else place(0);
  };
  addEventListener("pointerup", end);
  addEventListener("pointercancel", end);
  stage.addEventListener("click", (e) => {
    const a = e.target.closest(".fly");
    if (!a) return;
    if (moved) { e.preventDefault(); moved = false; return; }
    if (!a.classList.contains("front")) { e.preventDefault(); at = +a.dataset.i; place(0); }
  });
  el.addEventListener("click", (e) => { const b = e.target.closest("[data-step]"); if (b) go(+b.dataset.step); });
  el.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
  place(0);
}

async function latest(el) { carousel(el, (await catalog()).all.filter((x) => !x.c.past)); }

/* Past collections as a card file: a tab brings its picture to the front. */
async function past(el) {
  const list = (await catalog()).all.filter((x) => x.c.past || x.c.season);
  if (!list.length) return;
  const box = $("[data-list]", el);
  box.innerHTML = `<div class="tabs" role="tablist" aria-label="${T.folders}">${list.map(({ c, title }, i) => `<button type="button" role="tab" id="tab${i}" aria-controls="file${i}">${esc(tr(c, "season") || title)}</button>`).join("")}</div>${list.map(({ c, title, molds }, i) => `<div class="folder" role="tabpanel" id="file${i}" aria-labelledby="tab${i}">${pic(c.cover, 1100, 900, title)}<div class="cap"><strong>${esc(title)}</strong>${count(molds.length)}<br>${btn(T.see, url("collection", { slug: c.slug }))}</div></div>`).join("")}`;
  const tabs = $$("[role=tab]", box);
  const show = (at) => {
    tabs.forEach((b, i) => { b.setAttribute("aria-selected", i === at); b.tabIndex = i === at ? 0 : -1; });
    $$(".folder", box).forEach((f, i) => { f.hidden = i !== at; });
  };
  box.addEventListener("click", (e) => { const i = tabs.indexOf(e.target.closest("[role=tab]")); if (i >= 0) show(i); });
  box.addEventListener("keydown", (e) => {
    const i = tabs.indexOf(e.target), step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (i < 0 || !step) return;
    const to = (i + step + tabs.length) % tabs.length;
    show(to);
    tabs[to].focus();
  });
  show(0);
  el.hidden = false;
}

async function favorites(el) {
  const list = (await catalog()).molds.filter((m) => m.favorite);
  if (list.length) { put(el, list.map(card).join("")); el.closest("section").hidden = false; }
}

async function collections(el) {
  put(el, (await catalog()).all.map(({ c, title, molds }) => `<a class="tile" href="${url("collection", { slug: c.slug })}">${pic(c.cover, 500, 500, title)}<strong>${esc(title)}</strong><span>${count(molds.length)}</span></a>`).join(""));
}

/* A collection reads like a booklet: photo on one side, words on the other. */
async function booklet(el) {
  const { all } = await catalog();
  const one = all.find((x) => x.c.slug === slug);
  if (!one) { el.innerHTML = `<h1>${T.none}</h1><p>${btn(T.all, url("collections"), "more")}</p>`; return; }
  const { c, title, molds } = one;
  if (!I.slug) document.title = title + " | Formaretta";
  const ask = `<div class="ask">${priceOf(title, T.priceCol)}${priceOf(T.all, T.priceAll, "more")}</div>`;
  const leaf = (it) => {
    const to = `href="${url("mold", { slug: it.slug })}" data-mold="${esc(it.slug)}"`;
    return `<article class="leaf"><a ${to} tabindex="-1" aria-hidden="true">${pic(it.photo, 800, 900, tr(it, "title"))}</a><div><h2><a ${to}>${esc(tr(it, "title"))}</a></h2><p>${esc(tr(it, "note") || tr(it, "summary"))}</p><p class="tiny">${esc(size(it))}<br>${it.plaster ? T.castP : T.castR}</p><div class="row"><a class="more" ${to}>${T.details}</a>${heart(it)}</div></div></article>`;
  };
  const mid = molds.length > 5 ? Math.ceil(molds.length / 2) : 0;
  put(el, `<a class="back" href="${url("collections")}">${T.all}</a><header class="open">${pic(c.cover, 1200, 800, title, true)}<div><h1>${esc(title)}</h1><p>${esc(tr(c, "story") || tr(c, "intro"))}</p>${priceOf(title, T.priceCol)}</div></header><div class="book">${molds.map((m, i) => leaf(m) + (mid && i === mid - 1 ? ask : "")).join("")}${ask}</div>`);
  const others = all.filter((x) => x !== one);
  if (others.length) { carousel($("[data-others] .air"), others); $("[data-others]").hidden = false; }
}

/* All molds: two small filters above the pictures, by material and by theme. */
async function gallery(el) {
  const { all, molds } = await catalog();
  const filters = {
    f: [T.fMat, [["resin", T.fResin, () => true], ["plaster", T.fPlaster, (m) => m.plaster], ["deep", T.fDeep, (m) => m.deep]]],
    t: [T.theme, all.map(({ c, title }) => [c.slug, title, (m) => m.collection === c.slug])],
  };
  $(".pick", el).innerHTML = Object.entries(filters).map(([k, [name, list]]) => `<select name="${k}" aria-label="${esc(name)}"><option value="">${esc(name)}</option>${list.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join("")}</select>`).join("");
  const picks = $$("select", el);
  const test = (k, v) => (filters[k][1].find((x) => x[0] === v) || [0, 0, () => true])[2];
  const show = () => {
    const q = new URLSearchParams(location.search);
    picks.forEach((s) => {
      s.value = q.get(s.name) || "";
      if (s.selectedIndex < 0) s.value = "";
      s.options[0].textContent = s.value ? T.any : filters[s.name][0];
      s.classList.toggle("on", !!s.value);
    });
    const [f, t] = picks;
    const list = molds.filter(test("f", f.value)).filter(test("t", t.value));
    // A choice that would leave the page empty cannot be picked.
    [[f, t], [t, f]].forEach(([s, other]) => [...s.options].forEach((o) => { o.disabled = !!o.value && !molds.some((m) => test(s.name, o.value)(m) && test(other.name, other.value)(m)); }));
    $(".sum", el).textContent = count(list.length);
    put($(".grid", el), list.map(card).join(""));
    marks();
    lands();
  };
  el.addEventListener("change", () => {
    const q = Object.fromEntries(picks.filter((s) => s.value).map((s) => [s.name, s.value]));
    history.pushState(null, "", url("molds", Object.keys(q).length ? q : null));
    show();
  });
  addEventListener("popstate", show);
  show();
}

async function savedList(el) {
  const { molds } = await catalog();
  const list = saved.map((s) => molds.find((m) => m.slug === s)).filter(Boolean);
  $(".grid", el).innerHTML = list.map(card).join("");
  $("[data-none]", el).hidden = list.length > 0;
  $("[data-do]", el).hidden = !list.length;
  const names = list.map((m) => `${tr(m, "title")} (${m.sku})`);
  const link = location.origin + url("saved", { m: list.map((m) => m.slug).join(",") });
  $("[data-ask]", el).href = url("wholesale", { mold: names.join("\n") });
  $("[data-mail]", el).href = "mailto:?subject=" + encodeURIComponent(T.mailS) + "&body=" + encodeURIComponent(names.join("\n") + "\n\n" + link);
  const copy = $("[data-copy]", el);
  copy.onclick = async () => { try { await navigator.clipboard.writeText(link); copy.textContent = T.copied; } catch (e) { prompt(T.copy, link); } };
}

async function mold(el) {
  const { molds } = await catalog();
  const it = molds.find((m) => m.slug === slug);
  if (!it) { el.innerHTML = `<h1>${T.none}</h1><p>${btn(T.allMolds, url("molds"), "more")}</p>`; return; }
  if (!I.slug) document.title = tr(it, "title") + " | Formaretta";
  put(el, `<a class="back" href="${url("collection", { slug: it.collection })}">${T.molds}</a>` + moldView(it, "h1"));
  const also = molds.filter((x) => x.collection === it.collection && x !== it).slice(0, 5);
  if (also.length) { put($("[data-also] .grid"), also.map(card).join("")); $("[data-also]").hidden = false; }
}

async function optional(el, name, html) {
  const items = await load(name);
  if (!items.length) return;
  (el.firstElementChild ? el.lastElementChild : el).innerHTML = items.map(html).join("");
  el.hidden = false;
}

// An old ?slug= link moves on to the page of that mold or collection.
const kind = document.body.dataset.page;
if (!I.slug && slug && I.have.includes(kind + "-" + slug)) location.replace(url(kind, { slug }));

const run = (sel, fn, quiet) => { const el = $(sel); if (el) fn(el).then(marks, () => { if (!quiet && !I.built) el.innerHTML = `<p class="note">${T.err}</p>`; }); };
run("[data-latest]", latest);
run("[data-past]", past, true);
run("[data-favorites]", favorites, true);
run("[data-collections]", collections);
run("[data-booklet]", booklet);
run("[data-gallery]", gallery);
run("[data-saved]", savedList);
run("[data-mold-page]", mold);
run("[data-reviews]", (el) => optional(el, "Reviews", (r) => `<blockquote><p>${esc(tr(r, "text"))}</p><footer>${esc([r.author, tr(r, "country")].filter(Boolean).join(", "))}</footer></blockquote>`), true);
run("[data-cases]", (el) => optional(el, "Cases", (c) => `<div class="card">${pic(c.photo, 600, 600, tr(c, "title"))}<strong>${esc(tr(c, "title"))}</strong><span>${esc(tr(c, "text"))}</span></div>`), true);
run("[data-stockists]", (el) => optional(el, "Stockists", (s) => `<div><strong>${s.link ? `<a href="${esc(s.link)}" rel="noopener">${esc(s.title)}</a>` : esc(s.title)}</strong>${esc(tr(s, "country"))}</div>`), true);
run("[data-documents]", (el) => optional(el, "Documents", (d) => `<li><a href="${esc(d.link)}">${esc(tr(d, "title"))}</a></li>`), true);

function lands() { $$("a[data-keep]").forEach((a) => { a.href = a.pathname + location.search; }); }
lands();
marks();
if (saved.length) keep();
const burger = $(".burger"), menu = $("#menu");
const toggle = (open) => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => toggle(!menu.classList.contains("open")));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) { toggle(false); burger.focus(); } });
document.addEventListener("click", (e) => { if (!e.target.closest(".top")) toggle(false); });
$("[data-print]")?.addEventListener("click", () => window.print());
