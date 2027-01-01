/* Google Analytics. Visitors in Europe are asked first; elsewhere it runs until someone says no. */
const ID = "G-MDRYBDXTQZ", KEY = "formaretta-stats";
const box = document.querySelector("[data-stats]");
let choice = "";
try { choice = localStorage.getItem(KEY) || ""; } catch (e) { /* private mode: asked again next time */ }
let zone = "";
try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { /* unknown place: ask */ }
const ask = !/^(America|Australia|Pacific|Africa|Asia|Indian)\//.test(zone) || zone === "Asia/Nicosia" || zone === "Asia/Famagusta";

function start() {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  gtag("js", new Date());
  gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.append(s);
}
function stop() {
  window["ga-disable-" + ID] = true;
  for (const c of document.cookie.split("; ")) {
    const n = c.split("=")[0];
    if (/^_ga/.test(n)) for (const d of ["", ";domain=" + location.hostname, ";domain=." + location.hostname.replace(/^www\./, "")]) document.cookie = n + "=;max-age=0;path=/" + d;
  }
}

if (choice === "yes" || (!choice && !ask && !navigator.globalPrivacyControl)) start();
else if (!choice && ask && !navigator.globalPrivacyControl) box.hidden = false;

box.addEventListener("click", (e) => {
  const b = e.target.closest("[data-say]");
  if (!b) return;
  choice = b.dataset.say;
  try { localStorage.setItem(KEY, choice); } catch (err) { /* private mode */ }
  box.hidden = true;
  if (choice === "yes") { window["ga-disable-" + ID] = false; start(); } else stop();
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("[data-stats-change]")) return;
  box.hidden = false;
  box.querySelector("button").focus();
});
// wholesale.js says when an enquiry has gone out.
addEventListener("formaretta-sent", () => window.gtag && gtag("event", "generate_lead"));
