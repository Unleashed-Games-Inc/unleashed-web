/* =====================================================================
   Unleashed Games — shared client-side localization engine
   =====================================================================
   One engine, loaded on every page. Pages add their own strings with
   HavenI18N.register({ en:{...}, zh:{...}, ... }); a small set of
   cross-page strings (footer, swapper, "back" link) lives here.

   Markup contract:
     <el data-i18n="key">            → textContent is replaced
     <el data-i18n-html="key">       → innerHTML is replaced (rich text)
   The footer language swapper and its styling are injected by this
   script, so pages don't each hand-roll one. It drops into the page's
   <footer> (or any #lang-mount element).

   Language is chosen: ?lang= in the URL → stored choice → browser language →
   English. A link like ?lang=zh-HK opens the site in that language and saves it,
   so it is reused on the next visit.

   Supported: en, zh (Chinese), fr, es, ja, ko, de (German), ru (Russian),
   pl (Polish), pt (Portuguese), uk (Ukrainian), th (Thai),
   ms (Malay), id (Indonesian), and
   zh-HK (Traditional Chinese, Hong Kong — also served to Taiwan/Macau).
   Browser detection routes Traditional-script / HK / TW / MO tags and
   Cantonese (yue) to zh-HK; other zh-* stays Simplified (zh).

   NOTE: translations are drafted for meaning and structure. Game canon
   (class, calling and element names) and brand/proper nouns are kept in
   English on purpose. Have a native speaker proof each locale, and give
   the Privacy page a legal check, before a public launch.
   ===================================================================== */
(function () {
  "use strict";

  var SUPPORTED = ["en", "zh", "zh-HK", "fr", "es", "ja", "ko", "de", "ru", "pl", "pt", "uk", "th", "ms", "id"];
  var CJK = { zh: 1, "zh-HK": 1, ja: 1, ko: 1 };
  var STORAGE_KEY = "haven_lang";

  var LANG_NAMES = {
    en: "English",
    zh: "简体中文",
    "zh-HK": "繁體中文（香港）",
    fr: "Français",
    es: "Español",
    ja: "日本語",
    ko: "한국어",
    de: "Deutsch",
    ru: "Русский",
    pl: "Polski",
    pt: "Português",
    uk: "Українська",
    th: "ไทย",
    ms: "Bahasa Melayu",
    id: "Bahasa Indonesia"
  };

  // Cross-page strings. Pages may override any of these via register().
  var store = {
    en: {
      langLabel: "Language",
      footerCopy: "TM & © 2026 Unleashed Games. All Rights Reserved.",
      navBack: "Back to Haven",
      footerPrivacy: "Privacy Policy",
      footerCookie: "Cookie Settings"
    },
    zh: {
      langLabel: "语言",
      footerCopy: "TM & © 2026 Unleashed Games. 保留所有权利。",
      navBack: "返回 Haven",
      footerPrivacy: "隐私政策",
      footerCookie: "Cookie 设置"
    },
    "zh-HK": {
      langLabel: "語言",
      footerCopy: "TM & © 2026 Unleashed Games. 版權所有，不得轉載。",
      navBack: "返回 Haven",
      footerPrivacy: "私隱政策",
      footerCookie: "Cookie 設定"
    },
    fr: {
      langLabel: "Langue",
      footerCopy: "TM & © 2026 Unleashed Games. Tous droits réservés.",
      navBack: "Retour à Haven",
      footerPrivacy: "Politique de confidentialité",
      footerCookie: "Paramètres des cookies"
    },
    es: {
      langLabel: "Idioma",
      footerCopy: "TM & © 2026 Unleashed Games. Todos los derechos reservados.",
      navBack: "Volver a Haven",
      footerPrivacy: "Política de privacidad",
      footerCookie: "Configuración de cookies"
    },
    ja: {
      langLabel: "言語",
      footerCopy: "TM & © 2026 Unleashed Games. All Rights Reserved.",
      navBack: "Haven に戻る",
      footerPrivacy: "プライバシーポリシー",
      footerCookie: "Cookie 設定"
    },
    ko: {
      langLabel: "언어",
      footerCopy: "TM & © 2026 Unleashed Games. All Rights Reserved.",
      navBack: "Haven으로 돌아가기",
      footerPrivacy: "개인정보처리방침",
      footerCookie: "쿠키 설정"
    },
    de: {
      langLabel: "Sprache",
      footerCopy: "TM & © 2026 Unleashed Games. Alle Rechte vorbehalten.",
      navBack: "Zurück zu Haven",
      footerPrivacy: "Datenschutzerklärung",
      footerCookie: "Cookie-Einstellungen"
    },
    ru: {
      langLabel: "Язык",
      footerCopy: "TM & © 2026 Unleashed Games. Все права защищены.",
      navBack: "Назад в Haven",
      footerPrivacy: "Политика конфиденциальности",
      footerCookie: "Настройки файлов cookie"
    },
    pl: {
      langLabel: "Język",
      footerCopy: "TM & © 2026 Unleashed Games. Wszelkie prawa zastrzeżone.",
      navBack: "Powrót do Haven",
      footerPrivacy: "Polityka prywatności",
      footerCookie: "Ustawienia plików cookie"
    },
    pt: {
      langLabel: "Idioma",
      footerCopy: "TM & © 2026 Unleashed Games. Todos os direitos reservados.",
      navBack: "Voltar para Haven",
      footerPrivacy: "Política de Privacidade",
      footerCookie: "Configurações de cookies"
    },
    uk: {
      langLabel: "Мова",
      footerCopy: "TM & © 2026 Unleashed Games. Усі права захищено.",
      navBack: "Назад до Haven",
      footerPrivacy: "Політика конфіденційності",
      footerCookie: "Налаштування файлів cookie"
    },
    th: {
      langLabel: "ภาษา",
      footerCopy: "TM & © 2026 Unleashed Games. สงวนลิขสิทธิ์ทั้งหมด",
      navBack: "กลับไปที่ Haven",
      footerPrivacy: "นโยบายความเป็นส่วนตัว",
      footerCookie: "การตั้งค่าคุกกี้"
    },
    ms: {
      langLabel: "Bahasa",
      footerCopy: "TM & © 2026 Unleashed Games. Hak cipta terpelihara.",
      navBack: "Kembali ke Haven",
      footerPrivacy: "Dasar Privasi",
      footerCookie: "Tetapan Kuki"
    },
    id: {
      langLabel: "Bahasa",
      footerCopy: "TM & © 2026 Unleashed Games. Semua hak dilindungi.",
      navBack: "Kembali ke Haven",
      footerPrivacy: "Kebijakan Privasi",
      footerCookie: "Pengaturan Cookie"
    }
  };

  function register(dict) {
    if (!dict) return;
    SUPPORTED.forEach(function (lang) {
      if (!dict[lang]) return;
      if (!store[lang]) store[lang] = {};
      var src = dict[lang];
      for (var k in src) {
        if (Object.prototype.hasOwnProperty.call(src, k)) store[lang][k] = src[k];
      }
    });
  }

  function normalize(lang) {
    if (!lang) return null;
    lang = lang.toLowerCase();
    if (lang.indexOf("yue") === 0) return "zh-HK";        // Cantonese → Hong Kong Traditional
    if (lang.indexOf("zh") === 0) {
      // Traditional-script regions (HK / Macau / Taiwan / Hant) favor Hong Kong;
      // everything else (mainland / Singapore / bare zh) is Simplified.
      if (/hant|hk|mo|tw/.test(lang)) return "zh-HK";
      return "zh";
    }
    var base = lang.split("-")[0];
    return SUPPORTED.indexOf(base) !== -1 ? base : null;
  }

  // An explicit ?lang= in the URL wins, so a link can open the site in a chosen
  // language. Accepts a supported code (e.g. zh-HK) or anything normalize() maps
  // (zh-TW → zh-HK, pt-BR → pt, TH → th).
  function fromQuery() {
    try {
      var m = /[?&]lang=([^&#]+)/.exec(window.location.search);
      if (!m) return null;
      var v = decodeURIComponent(m[1].replace(/\+/g, " ")).trim();
      if (SUPPORTED.indexOf(v) !== -1) return v;
      return normalize(v);
    } catch (e) { return null; }
  }

  function detectLang() {
    var q = fromQuery();
    if (q) return q;
    var stored;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) { stored = null; }
    if (stored && SUPPORTED.indexOf(stored) !== -1) return stored;
    var navLangs = navigator.languages || [navigator.language];
    for (var i = 0; i < navLangs.length; i++) {
      var hit = normalize(navLangs[i]);
      if (hit) return hit;
    }
    return "en";
  }

  function lookup(lang, key) {
    var d = store[lang];
    if (d && key in d) return d[key];
    var en = store.en;
    if (en && key in en) return en[key];
    return null;
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    var html = document.documentElement;

    html.setAttribute("lang", lang);
    html.classList.toggle("cjk", !!CJK[lang]);

    var title = lookup(lang, "pageTitle");
    if (title) document.title = title;

    var textNodes = document.querySelectorAll("[data-i18n]");
    textNodes.forEach(function (el) {
      var val = lookup(lang, el.getAttribute("data-i18n"));
      if (typeof val === "string") el.textContent = val;
    });

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    htmlNodes.forEach(function (el) {
      var val = lookup(lang, el.getAttribute("data-i18n-html"));
      if (typeof val === "string") el.innerHTML = val;
    });

    var sel = document.getElementById("lang-select");
    if (sel && sel.value !== lang) sel.value = lang;
    var label = document.getElementById("lang-label");
    if (label) label.textContent = lookup(lang, "langLabel");

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}

    // let pages react (e.g. the quiz re-rendering dynamic content)
    try {
      window.dispatchEvent(new CustomEvent("havenlangchange", { detail: { lang: lang } }));
    } catch (e) {}
  }

  function injectStyle() {
    if (document.getElementById("haven-i18n-style")) return;
    var css =
      ".haven-lang{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 auto 18px;}" +
      ".haven-lang label{font:600 11px/1 'Carter Sans',sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#9B9A94;opacity:.75;}" +
      ".haven-lang .sel{position:relative;}" +
      ".haven-lang .sel::after{content:'';position:absolute;right:12px;top:50%;width:7px;height:7px;border-right:1.5px solid #D4A649;border-bottom:1.5px solid #D4A649;transform:translateY(-70%) rotate(45deg);pointer-events:none;}" +
      ".haven-lang select{appearance:none;-webkit-appearance:none;background:rgba(255,255,255,.04);border:1px solid rgba(212,166,73,.25);border-radius:2px;color:#E8E6E0;font:400 13px/1.2 'Carter Sans',sans-serif;padding:8px 34px 8px 14px;cursor:pointer;outline:none;transition:border-color .2s,background .2s;}" +
      ".haven-lang select:hover,.haven-lang select:focus{border-color:#D4A649;background:rgba(255,255,255,.07);}" +
      ".haven-lang select option{background:#12121A;color:#E8E6E0;}" +
      "html.cjk body{font-family:'Carter Sans','PingFang SC','Hiragino Sans','Yu Gothic','Malgun Gothic','Noto Sans CJK','Microsoft YaHei',sans-serif;}";
    var style = document.createElement("style");
    style.id = "haven-i18n-style";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function buildSwapper() {
    var wrap = document.createElement("div");
    wrap.className = "haven-lang";

    var label = document.createElement("label");
    label.id = "lang-label";
    label.setAttribute("for", "lang-select");
    label.textContent = store.en.langLabel;

    var selWrap = document.createElement("div");
    selWrap.className = "sel";

    var select = document.createElement("select");
    select.id = "lang-select";
    select.setAttribute("aria-label", "Select language");
    SUPPORTED.forEach(function (lang) {
      var opt = document.createElement("option");
      opt.value = lang;
      opt.textContent = LANG_NAMES[lang];
      select.appendChild(opt);
    });
    select.addEventListener("change", function () { applyLang(this.value); });

    selWrap.appendChild(select);
    wrap.appendChild(label);
    wrap.appendChild(selWrap);
    return wrap;
  }

  function mountSwapper() {
    if (document.getElementById("lang-select")) return; // already present
    var mount = document.getElementById("lang-mount");
    var swapper = buildSwapper();
    if (mount) {
      mount.appendChild(swapper);
      return;
    }
    var footer = document.querySelector("footer");
    if (footer) {
      footer.insertBefore(swapper, footer.firstChild);
    }
  }

  function init() {
    injectStyle();
    mountSwapper();
    applyLang(detectLang());
  }

  // Deferred scripts run while readyState is "interactive", BEFORE
  // DOMContentLoaded — so page-strings files (also deferred, loaded after
  // this engine) register before init() runs on DOMContentLoaded. Only a
  // script added after the document is fully loaded ("complete") inits now.
  if (document.readyState === "complete") {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }

  window.HavenI18N = {
    register: register,
    apply: applyLang,
    get: lookup,
    current: function () { return document.documentElement.getAttribute("lang") || "en"; },
    supported: SUPPORTED,
    names: LANG_NAMES
  };
})();
