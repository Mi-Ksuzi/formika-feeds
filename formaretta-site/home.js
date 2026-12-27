import { queryItems } from "/js/wix/items.js";
import { card } from "/cards.js";

function fill(id, category, limit, size) {
  var el = document.getElementById(id);
  queryItems("Molds", {
    filters: [{ field: "category", op: "eq", value: category }],
    sort: [{ field: "order", direction: "asc" }],
    limit: limit
  }).then(function (r) {
    el.innerHTML = r.items.length
      ? r.items.map(function (it, i) { return i < size ? card(it, 1200, 960) : card(it); }).join("")
      : '<p class="note">New molds are on the way.</p>';
  }).catch(function () {
    el.innerHTML = '<p class="note">The molds did not load. Refresh the page to try again.</p>';
  });
}
fill("feat", "Ornaments", 5, 2);
fill("jars", "Miniature jars", 4, 0);
