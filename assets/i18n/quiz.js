/* Quiz page strings for the shared i18n engine (assets/i18n.js).
   NOTE: This currently localizes the quiz CHROME only — the page title,
   the "Back to Haven" nav link and the footer (via shared keys). The
   quiz's own content (the twelve questions and, especially, the
   dynamically ASSEMBLED result readings in insightHtml) is built by
   English-grammar string concatenation and is NOT yet localized: doing
   it correctly requires rebuilding that sentence assembly per language,
   which is a dedicated follow-up. Canon (class/element/virtue names)
   stays English regardless. */
HavenI18N.register({
  en: { pageTitle: "Which Haven Class Are You? | Unleashed Games" },
  zh: { pageTitle: "你是哪种 Haven 职业？| Unleashed Games" },
  fr: { pageTitle: "Quelle classe de Haven êtes-vous ? | Unleashed Games" },
  es: { pageTitle: "¿Qué clase de Haven eres? | Unleashed Games" },
  ja: { pageTitle: "あなたはどの Haven クラス？ | Unleashed Games" },
  ko: { pageTitle: "당신은 어떤 Haven 클래스인가요? | Unleashed Games" },
  de: { pageTitle: "Welche Haven-Klasse bist du? | Unleashed Games" },
  ru: { pageTitle: "Какой вы класс в Haven? | Unleashed Games" },
  pl: { pageTitle: "Którą klasą Haven jesteś? | Unleashed Games" },
  pt: { pageTitle: "Qual classe de Haven você é? | Unleashed Games" },
  uk: { pageTitle: "Який ви клас у Haven? | Unleashed Games" },
  "zh-HK": { pageTitle: "你是哪種 Haven 職業？| Unleashed Games" },
  th: { pageTitle: "คุณคือคลาส Haven แบบไหน | Unleashed Games" },
  ms: { pageTitle: "Kelas Haven Manakah Anda? | Unleashed Games" },
  id: { pageTitle: "Kelas Haven Apakah Kamu? | Unleashed Games" }
});
