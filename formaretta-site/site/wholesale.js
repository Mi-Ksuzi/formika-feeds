import { createFormStore, FORM_ERROR, otherText, otherValue } from "/js/wix/form-store.js";
import { esc, I } from "/studio.js";

var T = I.t;
var label = function (s) { return I.form[s] || s; };

var root = document.getElementById("form");
var store = createFormStore({ formId: "bcafafe2-5322-47c0-8d55-62fc065013d7" });
var mold = new URLSearchParams(location.search).get("mold") || root.dataset.fill;
var OTHER = "__other";
var key = "";
var prefilled = false;
var sent = false;

function fieldOf(target) {
  return store.getState().form.fields.find(function (f) { return f.target === target; });
}
function control(f) {
  var a = ' id="' + f.target + '" name="' + f.target + '" aria-describedby="' + f.target + '-err"' + (f.required ? " aria-required=\"true\"" : "") + (f.readOnly ? " disabled" : "");
  if (f.control === "textarea") return "<textarea" + a + (f.validation && f.validation.maxLength ? ' maxlength="' + f.validation.maxLength + '"' : "") + "></textarea>";
  if (f.control === "select" || f.control === "radio") {
    return "<select" + a + '><option value="">' + T.choose + '</option>' +
      f.choices.map(function (c) { return '<option value="' + esc(c.value) + '">' + esc(label(c.label)) + "</option>"; }).join("") +
      (f.otherOption ? '<option value="' + OTHER + '">' + esc(label(f.otherOption.label || "Other")) + "</option>" : "") + "</select>" +
      (f.otherOption ? '<input class="other" type="text" data-other="' + f.target + '" aria-label="' + esc(label(f.label)) + ', other" hidden>' : "");
  }
  if (f.control === "checkbox") return '<input type="checkbox"' + a + ">";
  var type = { email: "email", url: "url", number: "number", date: "date", phone: "tel" }[f.control] || "text";
  var auto = { email: "email", company: "organization" }[f.control] || (/FIRST_NAME/.test(f.identifier) ? "name" : /COMPANY/.test(f.identifier) ? "organization" : "");
  return '<input type="' + type + '"' + a + (auto ? ' autocomplete="' + auto + '"' : "") + ">";
}
function build(s) {
  root.innerHTML = '<form class="f" novalidate>' + s.form.fields.map(function (f) {
    return '<div><label for="' + f.target + '">' + esc(label(f.label)) + (f.required ? "" : " (" + T.opt + ")") + "</label>" + control(f) +
      '<p class="err" role="alert" id="' + f.target + '-err"></p></div>';
  }).join("") + '<p class="err" role="alert" id="form-err"></p><button class="btn btn-blue" type="submit">' + esc(T.send || s.form.submitText || "Send") + "</button></form>";
}
function sync(s) {
  s.form.fields.forEach(function (f) {
    var el = document.getElementById(f.target);
    if (!el) return;
    var v = s.values[f.target], err = (s.errors[f.target] && (T.ferr || s.errors[f.target])) || "";
    if (el.type === "checkbox") el.checked = v === true;
    else if (f.otherOption && el.tagName === "SELECT") {
      var t = otherText(f, v), o = root.querySelector('[data-other="' + f.target + '"]');
      if (t != null) { el.value = OTHER; o.hidden = false; if (o !== document.activeElement) o.value = t; }
      else if (el.value !== OTHER || v) { el.value = v || ""; o.hidden = true; }
    } else if (el !== document.activeElement) el.value = v == null ? "" : v;
    if (err) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
    document.getElementById(f.target + "-err").textContent = err;
  });
  document.getElementById("form-err").textContent = (s.errors[FORM_ERROR] && (T.ferr || s.errors[FORM_ERROR])) || "";
  var b = root.querySelector("button");
  b.disabled = s.loading;
  b.setAttribute("aria-busy", s.loading);
}
function render(s) {
  if (s.outcome) {
    if (!sent) dispatchEvent(new Event("formaretta-sent"));
    sent = true;
    root.innerHTML = '<p class="lead" role="status" tabindex="-1">' + esc((!T.send && s.outcome.message) || T.thanks) + "</p>";
    root.firstChild.focus();
    return;
  }
  if (!s.form) {
    if (s.errors && s.errors[FORM_ERROR]) root.innerHTML = '<p class="note">' + T.ffail + "</p>";
    return;
  }
  if (s.closed) { root.innerHTML = '<p class="note">' + esc(s.form.disabledMessage || "We are not taking enquiries through this form right now.") + "</p>"; return; }
  var k = s.form.fields.map(function (f) { return f.target; }).join();
  if (k !== key) { key = k; build(s); }
  sync(s);
  if (mold && !prefilled) {
    prefilled = true;
    var area = s.form.fields.find(function (f) { return f.control === "textarea"; });
    if (area && !s.values[area.target]) store.setValue(area.target, mold);
  }
}
root.addEventListener("input", function (e) {
  var t = e.target;
  if (t.dataset.other) { store.setValue(t.dataset.other, otherValue(fieldOf(t.dataset.other), t.value)); return; }
  if (!t.name) return;
  if (t.value === OTHER) {
    var o = root.querySelector('[data-other="' + t.name + '"]');
    o.hidden = false;
    store.setValue(t.name, otherValue(fieldOf(t.name), o.value));
    o.focus();
    return;
  }
  store.setValue(t.name, t.type === "checkbox" ? t.checked : t.value);
});
root.addEventListener("focusout", function (e) { if (e.target.name && e.target.value !== OTHER) store.validate(e.target.name); });
root.addEventListener("submit", function (e) { store.submit(e); });
store.subscribe(render);
render(store.getState());
store.start();
