/* =====================================================================
   Haven class quiz — translations (zh / fr / es / ja / ko)
   =====================================================================
   English is the source and lives inline in quiz/index.html (EN_UI /
   EN_TPL / EN_DATA). This file only supplies the other languages.

   Shape, per language:
     ui   : flat map of fixed chrome strings (keys mirror EN_UI)
     tpl  : grammar builders — functions that assemble sentences whose
            word order / particles differ by language (keys mirror EN_TPL)
     data : translated copies of the quiz's prose data, applied over the
            English tables at render time (keys mirror EN_DATA)

   KEPT IN ENGLISH everywhere (canon / game proper nouns): Haven,
   Unleashed Games, class names (Warrior, Mage, Justicar, …), element
   names (Fire, Water, Air, Earth, Light, Life, Shadow), virtue names
   (Wisdom, Resistance, Compassion, Tolerance, Sacrifice, Justice,
   Pragmatism), power/mark/boon names, spell/ability names, weapon names.
   The generated share-card IMAGE is left in English (its display font
   has no CJK glyphs). Anything a language omits falls back to English.

   Machine-drafted for meaning — have a native speaker proof each locale
   before launch. Fill the per-language blocks below.
   ===================================================================== */
window.HAVEN_QUIZ_I18N = {
  // zh: { ui:{…}, tpl:{…}, data:{…} },
  // fr: { … }, es: { … }, ja: { … }, ko: { … }
};
