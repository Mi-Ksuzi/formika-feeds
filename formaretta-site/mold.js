import { createItemStore } from "/js/wix/item-store.js";
import { queryItems } from "/js/wix/items.js";
import { imgSrc } from "/js/wix/media.js";
import { card, esc } from "/cards.js";

var root = document.getElementById("mold");
var slug = new URLSearchParams(location.search).get("slug") || "";
var store = createItemStore({ collectionId: "Molds", ref: { by: { field: "slug", value: slug } } });
var shown = "";

function render(s) {
  if (s.notFound || s.error) {
    root.innerHTML = "<h1>" + (s.notFound ? "We could not find this mold" : "This page did not load") + '</h1><p class="lead"><a href="/molds.html">See all molds</a></p>';
    return;
  }
  if (!s.item || shown === s.item._id) return;
  var it = s.item;
  shown = it._id;
  document.title = it.title + " | Formaretta";
  document.querySelector('meta[name="description"]').content = it.summary + ". Silicone mold for epoxy resin, handmade in Ukraine.";
  var photos = [it.photo, it.photo2, it.photo3, it.photo4].filter(Boolean);
  var spec = [["Finished piece", it.size], ["Cavities", it.cavities], ["Resin needed", it.resin], ["Material", "Platinum silicone"], ["SKU", it.sku]]
    .filter(function (r) { return r[1]; })
    .map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("");
  root.innerHTML = '<a class="back" href="/molds.html">All molds</a><div class="detail"><div>' +
    (photos.length ? '<img class="big" src="' + esc(imgSrc(photos[0], 1200, 1200)) + '" alt="' + esc(it.title) + '">' : "") +
    (photos.length > 1 ? '<div class="thumbs">' + photos.map(function (p, i) {
      return '<button type="button" aria-label="Show photo ' + (i + 1) + '" aria-pressed="' + (i === 0) + '" data-p="' + esc(p) + '"><img src="' + esc(imgSrc(p, 300, 300)) + '" alt=""></button>';
    }).join("") + "</div>" : "") +
    "</div><div><h1>" + esc(it.title) + '</h1><p class="lead">' + esc(it.summary) + "</p><div data-body></div><dl class=\"spec\">" + spec +
    '</dl><p>Made for epoxy resin. To clean the mold, lift off cured bits with clear tape. Resin, flowers and ribbon are not included.</p><a class="btn btn-blue" href="/wholesale.html?mold=' +
    encodeURIComponent(it.title + " (" + it.sku + ")") + '">Ask about this mold</a></div></div>';
  root.querySelector("[data-body]").innerHTML = it.description || "";
  queryItems("Molds", { filters: [{ field: "category", op: "eq", value: it.category }, { field: "slug", op: "ne", value: it.slug }], sort: [{ field: "order", direction: "asc" }], limit: 4 })
    .then(function (r) {
      if (!r.items.length) return;
      document.getElementById("also-list").innerHTML = r.items.map(function (x) { return card(x); }).join("");
      document.getElementById("also").hidden = false;
    }).catch(function () {});
}
root.addEventListener("click", function (e) {
  var b = e.target.closest("[data-p]");
  if (!b) return;
  root.querySelector(".big").src = imgSrc(b.dataset.p, 1200, 1200);
  root.querySelectorAll("[data-p]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
});
store.subscribe(render);
render(store.getState());
store.start();
