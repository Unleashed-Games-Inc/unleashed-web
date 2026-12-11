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

  // Header share button labels (machine-drafted, flag for native review).
  var SHARE = {
    en: { label: "Share", copied: "Link copied" },
    zh: { label: "分享", copied: "链接已复制" },
    "zh-HK": { label: "分享", copied: "連結已複製" },
    fr: { label: "Partager", copied: "Lien copié" },
    es: { label: "Compartir", copied: "Enlace copiado" },
    ja: { label: "共有", copied: "リンクをコピーしました" },
    ko: { label: "공유", copied: "링크가 복사되었습니다" },
    de: { label: "Teilen", copied: "Link kopiert" },
    ru: { label: "Поделиться", copied: "Ссылка скопирована" },
    pl: { label: "Udostępnij", copied: "Link skopiowany" },
    pt: { label: "Compartilhar", copied: "Link copiado" },
    uk: { label: "Поділитися", copied: "Посилання скопійовано" },
    th: { label: "แชร์", copied: "คัดลอกลิงก์แล้ว" },
    ms: { label: "Kongsi", copied: "Pautan disalin" },
    id: { label: "Bagikan", copied: "Tautan disalin" }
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
    syncHeaderSwapper(lang);
    syncShareButton(lang);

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
      /* header switcher: a globe pill in the nav that opens a native-name dropdown */
      ".haven-lang-hd{position:relative;display:flex;align-items:center;}" +
      ".haven-lang-hd>button{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.04);border:1px solid rgba(212,166,73,.3);border-radius:999px;color:#E8E6E0;font:400 12px/1 'Carter Sans',sans-serif;letter-spacing:.5px;padding:7px 11px;cursor:pointer;outline:none;transition:border-color .2s,background .2s;}" +
      ".haven-lang-hd>button:hover,.haven-lang-hd>button[aria-expanded='true']{border-color:#D4A649;background:rgba(255,255,255,.07);}" +
      ".haven-lang-hd .globe{width:15px;height:15px;display:block;flex:0 0 auto;}" +
      ".haven-lang-hd .code{font-variant:small-caps;}" +
      ".haven-lang-hd .chev{width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-2px) rotate(45deg);transition:transform .2s;opacity:.8;}" +
      ".haven-lang-hd>button[aria-expanded='true'] .chev{transform:translateY(1px) rotate(225deg);}" +
      ".haven-lang-hd .menu{position:absolute;top:calc(100% + 10px);right:0;width:188px;background:#12121A;border:1px solid rgba(212,166,73,.22);border-radius:10px;padding:6px;z-index:60;max-height:0;overflow:hidden;opacity:0;visibility:hidden;transition:max-height .22s ease,opacity .18s ease,visibility .18s;box-shadow:0 12px 30px rgba(0,0,0,.45);}" +
      ".haven-lang-hd.open .menu{max-height:420px;overflow-y:auto;opacity:1;visibility:visible;}" +
      ".haven-lang-hd .opt{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 11px;border-radius:7px;cursor:pointer;font:400 13px/1.2 'Carter Sans',sans-serif;color:rgba(232,230,224,.72);transition:background .15s,color .15s;}" +
      ".haven-lang-hd .opt:hover{background:rgba(255,255,255,.06);color:#E8E6E0;}" +
      ".haven-lang-hd .opt[aria-selected='true']{color:#E7D9B4;background:rgba(212,166,73,.12);}" +
      ".haven-lang-hd .opt .ck{width:12px;height:7px;flex:0 0 auto;border-left:1.6px solid #D4A649;border-bottom:1.6px solid #D4A649;transform:translateY(-2px) rotate(-45deg);opacity:0;}" +
      ".haven-lang-hd .opt[aria-selected='true'] .ck{opacity:1;}" +
      /* header share button: native share sheet where available, else copy link + toast */
      ".haven-share{position:relative;display:flex;align-items:center;}" +
      ".haven-share--hd{margin:0 2px 0 4px;}" +
      ".haven-share-btn{display:flex;align-items:center;justify-content:center;background:transparent;border:0;padding:4px;color:var(--text-secondary,#9B9A94);cursor:pointer;outline:none;transition:color .2s;}" +
      ".haven-share-btn:hover{color:var(--gold,#D4A649);}" +
      ".haven-share-btn svg{width:18px;height:18px;display:block;}" +
      ".haven-share--ft .haven-share-btn{padding:0;}" +
      ".haven-share--ft .haven-share-btn svg{width:22px;height:22px;}" +
      ".haven-share-toast{position:absolute;top:calc(100% + 10px);right:0;white-space:nowrap;background:#12121A;border:1px solid rgba(212,166,73,.3);color:#E8E6E0;font:400 12px/1 'Carter Sans',sans-serif;letter-spacing:.3px;padding:7px 11px;border-radius:7px;box-shadow:0 10px 24px rgba(0,0,0,.45);opacity:0;transform:translateY(-4px);pointer-events:none;transition:opacity .18s ease,transform .18s ease;z-index:60;}" +
      ".haven-share--ft .haven-share-toast{top:auto;bottom:calc(100% + 10px);right:50%;transform:translate(50%,4px);}" +
      ".haven-share.copied .haven-share-toast{opacity:1;transform:translateY(0);}" +
      ".haven-share--ft.copied .haven-share-toast{transform:translate(50%,0);}" +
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
      // keep the dragon logo on top: drop the swapper just below the
      // logo/tagline rather than prepending it above everything.
      var after = footer.querySelector(".footer-mission") ||
                  footer.querySelector(".footer-logo");
      if (after && after.nextSibling) footer.insertBefore(swapper, after.nextSibling);
      else if (after) footer.appendChild(swapper);
      else footer.insertBefore(swapper, footer.firstChild);
    }
  }

  // Header switcher: a globe pill in the nav. Primary control; the footer
  // select stays as a fallback. Both sync through applyLang/havenlangchange.
  var GLOBE =
    '<svg class="globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.6" stroke-linecap="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/>' +
    '<path d="M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>';

  function buildHeaderSwapper() {
    var wrap = document.createElement("div");
    wrap.className = "haven-lang-hd";

    var btn = document.createElement("button");
    btn.id = "lang-hd-btn";
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Select language");
    btn.innerHTML = GLOBE +
      '<span class="code" id="lang-hd-code"></span><span class="chev"></span>';

    var menu = document.createElement("div");
    menu.className = "menu";
    menu.id = "lang-hd-menu";
    menu.setAttribute("role", "listbox");
    SUPPORTED.forEach(function (lang) {
      var opt = document.createElement("div");
      opt.className = "opt";
      opt.setAttribute("role", "option");
      opt.setAttribute("data-lang", lang);
      var name = document.createElement("span");
      name.textContent = LANG_NAMES[lang];
      var ck = document.createElement("span");
      ck.className = "ck";
      opt.appendChild(name);
      opt.appendChild(ck);
      opt.addEventListener("click", function () {
        applyLang(lang);
        closeHeaderMenu();
      });
      menu.appendChild(opt);
    });

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var isOpen = wrap.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    wrap.appendChild(btn);
    wrap.appendChild(menu);
    return wrap;
  }

  function syncHeaderSwapper(lang) {
    var code = document.getElementById("lang-hd-code");
    if (code) code.textContent = (lang || "en").toUpperCase();
    var menu = document.getElementById("lang-hd-menu");
    if (!menu) return;
    var opts = menu.querySelectorAll(".opt");
    for (var i = 0; i < opts.length; i++) {
      opts[i].setAttribute(
        "aria-selected",
        opts[i].getAttribute("data-lang") === lang ? "true" : "false"
      );
    }
  }

  function closeHeaderMenu() {
    var wrap = document.querySelector(".haven-lang-hd.open");
    if (!wrap) return;
    wrap.classList.remove("open");
    var btn = document.getElementById("lang-hd-btn");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function mountHeaderSwapper() {
    if (document.getElementById("lang-hd-btn")) return; // already present
    var nav = document.querySelector("nav");
    if (!nav) return; // pages without a nav keep just the footer swapper
    var sw = buildHeaderSwapper();
    var toggle = nav.querySelector(".nav-toggle");
    if (toggle) nav.insertBefore(sw, toggle);
    else nav.appendChild(sw);
    document.addEventListener("click", function (e) {
      var open = document.querySelector(".haven-lang-hd.open");
      if (open && !open.contains(e.target)) closeHeaderMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" || e.keyCode === 27) closeHeaderMenu();
    });
  }

  // Share button: one tap opens the native share sheet where the browser
  // has one (navigator.share, mostly mobile); otherwise it copies a
  // paste-able link and flashes a toast. The link carries the current
  // language so the recipient opens the page in the same language.
  var SHARE_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/>' +
    '<circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8 15.8 6.2"/>' +
    '<path d="M8.2 13.2 15.8 17.8"/></svg>';

  function shareURL() {
    var lang = document.documentElement.getAttribute("lang") || "en";
    return location.origin + location.pathname + "?lang=" + encodeURIComponent(lang);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; },
        function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function flashCopied(wrap) {
    if (!wrap) return;
    wrap.classList.add("copied");
    clearTimeout(wrap._shareT);
    wrap._shareT = setTimeout(function () { wrap.classList.remove("copied"); }, 1700);
  }

  function doShare(wrap) {
    var url = shareURL();
    var lang = document.documentElement.getAttribute("lang") || "en";
    if (navigator.share) {
      navigator.share({ title: document.title || "Haven", url: url })
        .catch(function () {});
      return;
    }
    copyText(url).then(function (ok) {
      if (ok) flashCopied(wrap);
      else window.prompt((SHARE[lang] || SHARE.en).copied + ":", url);
    });
  }

  // place is "hd" (nav) or "ft" (footer); both share buttons stay in sync.
  function buildShareButton(place) {
    var wrap = document.createElement("div");
    wrap.className = "haven-share haven-share--" + place;
    var btn = document.createElement("button");
    btn.className = "haven-share-btn";
    btn.type = "button";
    btn.innerHTML = SHARE_ICON;
    btn.addEventListener("click", function (e) { e.preventDefault(); doShare(wrap); });
    var toast = document.createElement("span");
    toast.className = "haven-share-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    wrap.appendChild(btn);
    wrap.appendChild(toast);
    return wrap;
  }

  function syncShareButton(lang) {
    var s = SHARE[lang] || SHARE.en;
    var btns = document.querySelectorAll(".haven-share-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-label", s.label);
      btns[i].setAttribute("title", s.label);
    }
    var toasts = document.querySelectorAll(".haven-share-toast");
    for (var j = 0; j < toasts.length; j++) toasts[j].textContent = s.copied;
  }

  function mountShareButton() {
    var nav = document.querySelector("nav");
    if (!nav || nav.querySelector(".haven-share")) return;
    var sw = buildShareButton("hd");
    var hd = nav.querySelector(".haven-lang-hd");
    var toggle = nav.querySelector(".nav-toggle");
    if (hd) nav.insertBefore(sw, hd);
    else if (toggle) nav.insertBefore(sw, toggle);
    else nav.appendChild(sw);
  }

  function mountFooterShare() {
    var socials = document.querySelector("footer .footer-socials");
    if (!socials || socials.querySelector(".haven-share")) return;
    socials.appendChild(buildShareButton("ft"));
  }

  function init() {
    injectStyle();
    mountSwapper();
    mountHeaderSwapper();
    mountShareButton();
    mountFooterShare();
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
