import { imgSrc } from "/js/wix/media.js";

export function esc(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function card(it, w, h) {
  return '<a class="card" href="/mold.html?slug=' + encodeURIComponent(it.slug) + '"><div class="ph">' +
    (it.photo ? '<img src="' + esc(imgSrc(it.photo, w || 800, h || 880)) + '" alt="' + esc(it.title) + '" loading="lazy">' : "") +
    "</div><strong>" + esc(it.title) + "</strong><span>" + esc(it.summary) + "</span></a>";
}
