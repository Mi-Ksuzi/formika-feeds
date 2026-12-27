import { createCollectionStore } from "/js/wix/collection-store.js";
import { distinctValues } from "/js/wix/items.js";
import { card, esc } from "/cards.js";

var SORT = [{ field: "order", direction: "asc" }];
var list = document.getElementById("list");
var chips = document.getElementById("chips");
var more = document.getElementById("more");
var current = new URLSearchParams(location.search).get("category") || "";
var categories = [];

function filters() {
  return current ? [{ field: "category", op: "eq", value: current }] : [];
}
function renderChips() {
  if (categories.length < 2) return;
  chips.innerHTML = [""].concat(categories).map(function (c) {
    return '<button type="button" data-c="' + esc(c) + '" aria-pressed="' + (c === current) + '">' + esc(c || "All molds") + "</button>";
  }).join("");
}

var store = createCollectionStore({ collectionId: "Molds", filters: filters(), sort: SORT, limit: 24 });
store.subscribe(render);
function render(s) {
  more.hidden = !s.hasNext;
  more.disabled = s.loadingMore;
  list.classList.toggle("dim", !!s.fetching);
  if (s.error) list.innerHTML = '<p class="note">The molds did not load. Refresh the page to try again.</p>';
  else if (!s.items) list.innerHTML = '<p class="note">Loading the molds…</p>';
  else if (!s.items.length) list.innerHTML = '<p class="note">No molds in this group yet.</p>';
  else list.innerHTML = s.items.map(function (it) { return card(it); }).join("");
}
render(store.getState());
store.start();

distinctValues("Molds", "category").then(function (v) { categories = v.slice().sort().reverse(); renderChips(); });
chips.addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (!b) return;
  current = b.dataset.c;
  history.replaceState(null, "", current ? "?category=" + encodeURIComponent(current) : location.pathname);
  chips.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
  store.setQuery({ filters: filters(), sort: SORT });
});
more.addEventListener("click", function () { store.loadMore(); });
