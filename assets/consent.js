// Google Analytics and the cookie choice for every page of the site. Load it in <head>, before any
// code that calls gtag():   <script src="/assets/consent.js"></script>
//
// How the choice is made:
//   - A visitor who has chosen before gets that choice (kept in localStorage, not in a cookie).
//   - A browser sending the Global Privacy Control signal counts as "declined" and is not asked.
//   - Visitors in Europe (EEA, UK, Switzerland, judged by the device's time zone) are asked with a
//     banner, and nothing is loaded from Google until they accept.
//   - Everyone else gets analytics without being asked, and can turn it off under "Cookie settings".
// Nothing loads on a local preview, so test visits never reach the real numbers.
(function () {
  var GA_ID = "G-WXYL5TTSKY";
  var CHOICE_KEY = "ug-cookie-choice";          // "granted" or "denied"
  var POLICY_URL = "/privacy/";
  var LIVE_HOST = /(^|\.)unleashedgames\.com$/; // the tag loads only here

  // Time zones outside "Europe/..." that are still in the EEA, or are EU outermost regions.
  var EXTRA_ZONES = ["Atlantic/Canary", "Atlantic/Madeira", "Atlantic/Azores", "Atlantic/Reykjavik", "Atlantic/Faroe",
    "Arctic/Longyearbyen", "Asia/Nicosia", "Asia/Famagusta", "Africa/Ceuta", "Indian/Reunion", "Indian/Mayotte",
    "America/Martinique", "America/Guadeloupe", "America/Cayenne", "America/Marigot"];

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  function inEurope() {
    var zone = "";
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { /* asked, to be safe */ }
    return !zone || zone.indexOf("Europe/") === 0 || EXTRA_ZONES.indexOf(zone) >= 0;
  }
  function stored() {
    try { var v = localStorage.getItem(CHOICE_KEY); return v === "granted" || v === "denied" ? v : null; } catch (e) { return null; }
  }
  function remember(choice) { try { localStorage.setItem(CHOICE_KEY, choice); } catch (e) { /* asked again next visit */ } }

  var loaded = false;
  function loadAnalytics() {
    window["ga-disable-" + GA_ID] = false;
    if (loaded || !LIVE_HOST.test(location.hostname)) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }
  function stopAnalytics() {
    window["ga-disable-" + GA_ID] = true; // Google's own off switch, if the tag is already on the page
    // remove the cookies Google Analytics set, on this host and on the parent domain
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name.indexOf("_ga") !== 0) return;
      var host = location.hostname, parent = host.split(".").slice(-2).join(".");
      [host, "." + host, "." + parent].forEach(function (d) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + d;
      });
      document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    });
  }
  // ugAnalyticsAllowed tells the pages whether usage may be measured at all: the quiz reads it before it
  // sends its extra anonymous totals (see quiz/index.html). It is unset until a choice exists, and false
  // on a local preview, so test visits never reach the real numbers.
  function apply(choice) {
    window.ugAnalyticsAllowed = choice === "granted" && LIVE_HOST.test(location.hostname);
    if (choice === "granted") loadAnalytics(); else stopAnalytics();
  }

  // ---------- the banner ----------
  var CSS =
    ".ug-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:2000;max-width:44rem;margin:0 auto;padding:18px 20px;" +
    "background:#12121A;border:1px solid rgba(212,166,73,.45);border-radius:6px;box-shadow:0 12px 48px rgba(0,0,0,.6);" +
    "color:#E8E6E0;font:15px/1.5 'Carter Sans',system-ui,sans-serif;display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px}" +
    ".ug-consent p{margin:0;flex:1 1 18rem}" +
    ".ug-consent a{color:#E8C97A;text-underline-offset:3px}" +
    ".ug-consent div{display:flex;gap:10px;flex:0 0 auto}" +
    ".ug-consent button{font:600 13px/1 'Carter Sans',system-ui,sans-serif;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;" +
    "padding:12px 20px;border-radius:4px;border:1px solid #D4A649;background:transparent;color:#E8C97A}" +
    ".ug-consent button[data-choice=granted]{background:#D4A649;color:#0A0A0F}" +
    ".ug-consent button:hover{filter:brightness(1.12)}" +
    ".ug-consent button:focus-visible{outline:2px solid #E8E6E0;outline-offset:2px}" +
    "@media (max-width:520px){.ug-consent div{flex:1 1 100%}.ug-consent button{flex:1}}";
  function showBanner() {
    if (document.querySelector(".ug-consent")) return;
    if (!document.getElementById("ug-consent-css")) {
      var st = document.createElement("style"); st.id = "ug-consent-css"; st.textContent = CSS; document.head.appendChild(st);
    }
    var box = document.createElement("section");
    box.className = "ug-consent"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Cookie choice");
    box.innerHTML =
      '<p>We use Google Analytics cookies to see how this site is used. They are set only if you accept. ' +
      '<a href="' + POLICY_URL + '">Privacy Policy</a></p>' +
      '<div><button type="button" data-choice="denied">Decline</button><button type="button" data-choice="granted">Accept</button></div>';
    box.addEventListener("click", function (e) {
      var choice = e.target.getAttribute && e.target.getAttribute("data-choice");
      if (!choice) return;
      remember(choice); apply(choice); box.remove();
    });
    document.body.appendChild(box);
  }
  function whenBodyReady(fn) {
    if (document.body) fn(); else document.addEventListener("DOMContentLoaded", fn);
  }

  // "Cookie settings" links (any element with data-cookie-settings) bring the banner back.
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-cookie-settings]");
    if (el) { e.preventDefault(); showBanner(); }
  });

  // ---------- decide ----------
  var choice = stored();
  if (choice) apply(choice);
  else if (navigator.globalPrivacyControl) apply("denied");
  else if (inEurope()) whenBodyReady(showBanner); // nothing loads until they answer
  else apply("granted");
})();
