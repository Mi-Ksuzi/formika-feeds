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

const moldCard = (it) => `<a class="card" href="${url("mold", { slug: it.slug })}"><div class="ph">${pic(it.photo, 800, 880, tr(it, "title"))}</div><strong>${esc(tr(it, "title"))}</strong><span>${esc(tr(it, "summary"))}</span></a>`;

async function collections(el) {
  const items = await load("MoldCollections");
  if (I.x === "De") items.sort((a, b) => (a.orderDe || a.order) - (b.orderDe || b.order));
  el.innerHTML = items.map((c) => `<a class="col" href="${url("collection", { slug: c.slug })}"><div class="ph">${pic(c.cover, 1100, 850, tr(c, "title"))}</div><strong>${esc(tr(c, "title"))}</strong><span>${esc(tr(c, "intro"))}</span></a>`).join("");
}

async function collection(el) {
  const [c] = await load("MoldCollections", eq("slug", slug), 1);
  if (!c) return message(el, T.none);
  const title = tr(c, "title");
  document.title = title + " | Formaretta";
  $('meta[name="description"]').content = tr(c, "intro");
  const molds = await load("Molds", eq("collection", slug));
  el.innerHTML = `<section class="cover"><div><h1>${esc(title)}</h1><p>${esc(tr(c, "story") || tr(c, "intro"))}</p><a class="btn btn-cream" href="${url("wholesale", { mold: title })}">${T.price}</a></div>${pic(c.cover, 1200, 1100, title)}</section>
<section class="wrap block"><div class="head"><h2>${T.molds}</h2><a class="more" href="${url("collections")}">${T.all}</a></div><div class="grid list">${molds.map(moldCard).join("")}</div></section>`;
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
  const also = (await load("Molds", eq("collection", it.collection))).filter((x) => x.slug !== slug).slice(0, 4);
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
run("[data-collection]", collection);
run("[data-mold]", mold);
run("[data-cases]", (el) => optional(el, "Cases", (c) => `<div class="card"><div class="ph">${pic(c.photo, 800, 880, tr(c, "title"))}</div><strong>${esc(tr(c, "title"))}</strong><span>${esc(tr(c, "text"))}</span></div>`), true);
run("[data-stockists]", (el) => optional(el, "Stockists", (s) => `<div><strong>${s.link ? `<a href="${esc(s.link)}" rel="noopener">${esc(s.title)}</a>` : esc(s.title)}</strong>${esc(tr(s, "country"))}</div>`), true);
run("[data-documents]", (el) => optional(el, "Documents", (d) => `<li><a href="${esc(d.link)}">${esc(tr(d, "title"))}</a></li>`), true);
document.querySelectorAll("a[data-keep]").forEach((a) => { a.href += location.search; });
$("[data-print]")?.addEventListener("click", () => window.print());
