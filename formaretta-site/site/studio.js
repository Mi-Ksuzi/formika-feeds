import { queryItems } from "/js/wix/items.js";
import { imgSrc } from "/js/wix/media.js";

export const I = JSON.parse(document.getElementById("i18n").textContent);
const T = I.t;
const $ = (s, r) => (r || document).querySelector(s);
const slug = new URLSearchParams(location.search).get("slug") || "";
const GB = [[/mold/g, "mould"], [/Mold(?! Atelier)/g, "Mould"], [/candies/g, "sweets"], [/Candies/g, "Sweets"], [/candy/g, "sweet"], [/Candy/g, "Sweet"], [/\bcenter(?! ?[;"])/g, "centre"]];
const mould = (s) => (I.gb ? GB.reduce((t, [a, b]) => t.replace(a, b), s) : s);

export function esc(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const tr = (it, f) => mould((I.x && it[f + I.x]) || it[f] || "");
const url = (page, params) => "/" + I.pre + page + ".html" + (params ? "?" + new URLSearchParams(params) : "");
const pic = (src, w, h, alt) => (src ? `<img src="${esc(imgSrc(src, w, h))}" alt="${esc(alt)}" loading="lazy">` : "");
const load = (name, filters, limit) => queryItems(name, { filters: filters || [], sort: [{ field: "order", direction: "asc" }], limit: limit || 50 }).then((r) => r.items);
const eq = (field, value) => [{ field, op: "eq", value }];
const etsyLink = (it) => (it.etsy ? `<a class="more" href="${esc(it.etsy)}" rel="noopener">${T.etsy}</a>` : "");
const message = (el, text) => { el.innerHTML = `<div class="wrap page"><h1>${text}</h1><p class="lead"><a href="${url("collections")}">${T.all}</a></p></div>`; };

const moldCard = (it) => `<a class="card" href="${url("mold", { slug: it.slug })}">${pic(it.photo, 600, 600, tr(it, "title"))}<strong>${esc(tr(it, "title"))}</strong><span>${esc(tr(it, "summary"))}</span></a>`;
const noun = { De: ["Form", "Formen"], Fr: ["moule", "moules"] }[I.x] || (I.gb ? ["mould", "moulds"] : ["mold", "molds"]);
const count = (n) => n + " " + noun[n === 1 ? 0 : 1];

async function catalog() {
  const [cols, molds] = await Promise.all([load("MoldCollections"), load("Molds", [], 100)]);
  if (I.x === "De") cols.sort((a, b) => (a.orderDe || a.order) - (b.orderDe || b.order));
  return cols.map((c) => ({ c, title: tr(c, "title"), molds: molds.filter((m) => m.collection === c.slug) }));
}

async function collections(el) {
  el.innerHTML = (await catalog()).map(({ c, title, molds }) => {
    const small = molds.filter((m) => m.photo && m.photo !== c.cover).slice(-2);
    return `<a class="col" href="${url("collection", { slug: c.slug })}"><div class="mos">${pic(c.cover, 700, 520, "")}${small.map((m) => pic(m.photo, 300, 300, "")).join("")}</div><strong>${esc(title)}</strong><span>${count(molds.length)}</span><span>${esc(tr(c, "intro"))}</span></a>`;
  }).join("");
}

// One screen for all molds and for each collection: the pills switch it without a reload.
async function browse(el) {
  const all = await catalog();
  const link = (s) => (s ? url("collection", { slug: s }) : url("collections"));
  el.innerHTML = `<nav class="pills" aria-label="${T.all}"><a class="all" href="${link("")}" data-s="">${T.all}</a>${all.map(({ c, title }) => `<a href="${link(c.slug)}" data-s="${esc(c.slug)}">${pic(c.cover, 100, 100, "")}${esc(title)}</a>`).join("")}</nav><div data-view></div>`;
  const show = () => {
    const s = /collection\.html$/.test(location.pathname) ? new URLSearchParams(location.search).get("slug") || "" : "";
    const one = all.find((x) => x.c.slug === s);
    const title = one ? one.title : s ? T.none : T.all;
    const list = one ? one.molds : all.flatMap((x) => x.molds);
    document.title = title + " | Formaretta";
    if (one) $('meta[name="description"]').content = tr(one.c, "intro");
    $("[data-view]", el).innerHTML = `<div class="intro"><div><h1>${esc(title)}</h1><p>${one ? esc(tr(one.c, "story") || tr(one.c, "intro")) : count(list.length)}</p></div><a class="btn btn-blue" href="${url("wholesale", one ? { mold: title } : null)}">${T.price}</a></div><div class="grid">${list.map(moldCard).join("")}</div>`;
    el.querySelectorAll("[data-s]").forEach((a) => (a.dataset.s === s ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    document.querySelectorAll("a[data-keep]").forEach((a) => { a.href = a.pathname.replace(/collections?\.html$/, s ? "collection.html" : "collections.html") + (s ? "?slug=" + encodeURIComponent(s) : ""); });
  };
  el.addEventListener("click", (e) => {
    const a = e.target.closest("[data-s]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    history.pushState(null, "", a.href);
    show();
  });
  addEventListener("popstate", show);
  show();
}

async function mold(el) {
  const [it] = await load("Molds", eq("slug", slug), 1);
  if (!it) return message(el, T.none);
  const title = tr(it, "title");
  document.title = title + " | Formaretta";
  $('meta[name="description"]').content = tr(it, "summary");
  const photos = [it.photo, it.photo2, it.photo3, it.photo4].filter(Boolean);
  const spec = [[T.size, I.x && it.size ? it.size.replace(/ \([^)]*\)/g, "").replace(/(\d)\.(\d)/g, "$1,$2").replace(/ each| high| wide| across| long/g, "") : it.size], [T.cav, it.cavities], [T.resin, I.x && it.resin ? "≈ " + it.resin.replace(/^About /, "").replace(/ \([^)]*\).*/, "") : it.resin], [T.mat, T.matv], [T.cast, it.plaster ? T.castP : T.castR], ["SKU", it.sku]]
    .filter((r) => r[1]).map((r) => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join("");
  el.innerHTML = `<a class="back" href="${url("collection", { slug: it.collection })}">${T.molds}</a><div class="detail"><div>${photos.length ? `<img class="big" src="${esc(imgSrc(photos[0], 1200, 1200))}" alt="${esc(title)}">` : ""}${photos.length > 1 ? `<div class="thumbs">${photos.map((p, i) => `<button type="button" aria-label="${T.photo} ${i + 1}" aria-pressed="${i === 0}" data-p="${esc(p)}"><img src="${esc(imgSrc(p, 300, 300))}" alt=""></button>`).join("")}</div>` : ""}</div>
<div><h1>${esc(title)}</h1><p class="lead">${esc(tr(it, "summary"))}</p><div data-body></div><dl class="spec">${spec}</dl><div class="acts"><a class="btn btn-blue" href="${url("wholesale", { mold: title + " (" + it.sku + ")" })}">${T.price}</a>${etsyLink(it)}</div></div></div>`;
  if (!I.x) $("[data-body]", el).innerHTML = mould(it.description || "");
  el.addEventListener("click", (e) => {
    const b = e.target.closest("[data-p]");
    if (!b) return;
    $(".big", el).src = imgSrc(b.dataset.p, 1200, 1200);
    el.querySelectorAll("[data-p]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  });
  const also = (await load("Molds", eq("collection", it.collection))).filter((x) => x.slug !== slug).slice(0, 5);
  if (also.length) { $("[data-also] .grid").innerHTML = also.map(moldCard).join(""); $("[data-also]").hidden = false; }
}

async function optional(el, name, html) {
  const items = await load(name);
  if (!items.length) return;
  (el.firstElementChild ? el.lastElementChild : el).innerHTML = items.map(html).join("");
  el.hidden = false;
}

const run = (sel, fn, quiet) => { const el = $(sel); if (el) fn(el).catch(() => { if (!quiet) el.innerHTML = `<p class="note">${T.err}</p>`; }); };
run("[data-collections]", collections);
run("[data-browse]", browse);
run("[data-mold]", mold);
run("[data-cases]", (el) => optional(el, "Cases", (c) => `<div class="card">${pic(c.photo, 600, 600, tr(c, "title"))}<strong>${esc(tr(c, "title"))}</strong><span>${esc(tr(c, "text"))}</span></div>`), true);
run("[data-stockists]", (el) => optional(el, "Stockists", (s) => `<div><strong>${s.link ? `<a href="${esc(s.link)}" rel="noopener">${esc(s.title)}</a>` : esc(s.title)}</strong>${esc(tr(s, "country"))}</div>`), true);
run("[data-documents]", (el) => optional(el, "Documents", (d) => `<li><a href="${esc(d.link)}">${esc(tr(d, "title"))}</a></li>`), true);
document.querySelectorAll("a[data-keep]").forEach((a) => { a.href += location.search; });
const burger = $(".burger"), menu = $("#menu");
const toggle = (open) => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => toggle(!menu.classList.contains("open")));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) { toggle(false); burger.focus(); } });
document.addEventListener("click", (e) => { if (!e.target.closest(".top")) toggle(false); });
$("[data-print]")?.addEventListener("click", () => window.print());
