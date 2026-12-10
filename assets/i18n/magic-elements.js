/* =====================================================================
   Magic page — translations for the interactive element browser
   =====================================================================
   The wheel, each element's detail panel, and the "What each element
   brings" grid are rendered at runtime from the ELEMENTS data array in
   magic/index.html. That data (and the English UI literals in the same
   inline script) stays the English SOURCE and the fallback; this file
   supplies the other five languages. The inline render functions read it
   through window.HAVEN_MAGIC_I18N, keyed by language → element id → field
   (plus shared "ui" labels and "roles" words).

   Canon kept in English in EVERY language (do not translate):
     - element names: Fire, Water, Air, Earth, Light, Life, Shadow
     - virtue names: Wisdom, Resistance, Compassion, Tolerance, Sacrifice,
       Justice, Pragmatism
     - class names (Paladin, Wizard, Druid, …) and all spell/ability names
     - in-game mechanic proper nouns: mark names (Burning, Chilled,
       Unstable, Stasis, Rooted, Charged, Poisoned), strength/power names
       (Firepower, Perception, Endurance, Resistance, Recovery, and the
       "Power it draws on" values Lux, Rage, Umbra, Mana, Vitality, Focus,
       "Energy and Combos") — all left as-is in the inline data.
     - Haven, Unleashed Games.

   Role words use the site-wide translations (Tank / Damage / Support /
   Control fixed by spec; Melee / Ranged / Healer translated naturally).

   Templates: %E is replaced with the element name, %V with the virtue
   name (both English) by the render code.

   NOTE: these translations are machine-drafted for meaning and structure.
   Have a native speaker proof each locale before a public launch. */
window.HAVEN_MAGIC_I18N = {
  zh: {
    ui: {
      onFoes: "对敌人：",
      toAllies: "对盟友：",
      classes: "职业：",
      virtue: "美德",
      powerDrawn: "所汲取的力量",
      leavesFoes: "留给敌人",
      lendsAllies: "借予盟友",
      abilities: "任何 %E 职业都可习得的技能",
      strongerBeside: "并肩更强",
      classesToCome: "即将登场的职业",
      notPlayable: '尚无职业可供游玩。<a href="../quiz/">接受试炼</a>，以解锁每个职业的卡牌。',
      close: "关闭",
      elementOf: "%E，应和 %V 的元素",
      show: "查看 %E",
      prevElement: "上一个元素：%E",
      nextElement: "下一个元素：%E"
    },
    roles: { Tank: "坦克", Melee: "近战", Ranged: "远程", Healer: "治疗", Damage: "输出", Support: "辅助", Control: "控制" },
    el: {
      light: {
        line: "你将守护之 Light 播撒于世间，抚平苦难与失去。",
        mark1: "不良状态持续更久",
        boon1: "全属性提升",
        pair: ["Stasis 让敌人的 Burning 持续更久。", "Stasis 让 Chilled 敌人的减速持续更久。"]
      },
      fire: {
        line: "你将魔法之 Fire 作为工具，惩罚那些犯下罪行的人。",
        mark1: "持续受到伤害",
        boon1: "造成更多伤害",
        pair: ["Burning 与 Poisoned 一同消磨敌人。", "Perception 让攻击命中，Firepower 让其更具威力。"]
      },
      earth: {
        line: "逻辑与理性指引你恰当地运用 Earth 的强大力量。",
        mark1: "被固定在原地",
        boon1: "命中更频繁",
        pair: ["先 Chilled 再 Rooted：先减速，后定身。", "Perception 让攻击命中，Firepower 让其更具威力。"]
      },
      shadow: {
        line: "改变需要牺牲，而牺牲解锁 Shadow 的力量。",
        mark1: "受到更多魔法伤害",
        boon1: "生命值更高",
        pair: ["Stasis 让敌人的 Unstable 持续更久。", "Endurance 提升生命值，Resistance 让其更持久。"]
      },
      water: {
        line: "你以 Water 的冰霜、幻象与恢复之力抵御邪恶。",
        mark1: "被减速",
        boon1: "受到更少伤害",
        pair: ["先 Chilled 再 Rooted：先减速，后定身。", "Resistance 与 Endurance 让队伍难以被击倒。"]
      },
      air: {
        line: "你让 Air 指引你的道路，而非将自己的意志强加于世界。",
        mark1: "受到更多物理伤害",
        boon1: "移动更快",
        pair: ["处于 Charged 的敌人受到各类武器更多伤害，Firepower 更会火上加油。", "Stasis 让敌人的 Charged 持续更久。"]
      },
      life: {
        line: "你礼赞 Life，守护它一切多样的形态、文化与观点。",
        mark1: "持续受到伤害",
        boon1: "生命恢复更快",
        pair: ["Poisoned 与 Burning 一同消磨敌人。", "Endurance 提升生命值，Recovery 让其回满。"]
      }
    }
  },

  fr: {
    ui: {
      onFoes: "Sur les ennemis :",
      toAllies: "Aux alliés :",
      classes: "Classes :",
      virtue: "Vertu",
      powerDrawn: "Puissance puisée",
      leavesFoes: "Inflige aux ennemis",
      lendsAllies: "Prête aux alliés",
      abilities: "Compétences que toute classe %E peut apprendre",
      strongerBeside: "Plus fort aux côtés de",
      classesToCome: "Classes à venir",
      notPlayable: 'Aucune ne peut encore être jouée. <a href="../quiz/">Passez l’Épreuve</a> pour débloquer la carte de chaque classe.',
      close: "Fermer",
      elementOf: "%E, l’élément de %V",
      show: "Afficher %E",
      prevElement: "Élément précédent : %E",
      nextElement: "Élément suivant : %E"
    },
    roles: { Tank: "Tank", Melee: "Mêlée", Ranged: "Distance", Healer: "Soigneur", Damage: "Dégâts", Support: "Soutien", Control: "Contrôle" },
    el: {
      light: {
        line: "Vous répandez la Light protectrice à travers le monde, apaisant la souffrance et la perte.",
        mark1: "les effets néfastes durent plus longtemps",
        boon1: "tous les attributs augmentés",
        pair: ["Stasis maintient un ennemi Burning plus longtemps.", "Stasis maintient un ennemi Chilled ralenti plus longtemps."]
      },
      fire: {
        line: "Vous utilisez la Fire magique comme un outil pour punir ceux qui commettent des crimes.",
        mark1: "subit des dégâts dans le temps",
        boon1: "inflige plus de dégâts",
        pair: ["Burning et Poisoned usent un ennemi de concert.", "Perception fait porter le coup ; Firepower le rend décisif."]
      },
      earth: {
        line: "La logique et la raison vous guident vers un usage juste des forces puissantes d’Earth.",
        mark1: "immobilisé sur place",
        boon1: "touche plus souvent",
        pair: ["Chilled, puis Rooted : d’abord ralenti, puis immobilisé.", "Perception fait porter le coup ; Firepower le rend décisif."]
      },
      shadow: {
        line: "Le changement exige le sacrifice et libère la puissance de Shadow.",
        mark1: "subit plus de dégâts magiques",
        boon1: "plus de points de vie",
        pair: ["Stasis maintient un ennemi Unstable plus longtemps.", "Endurance donne plus de vie ; Resistance la fait durer."]
      },
      water: {
        line: "Vous résistez au mal grâce aux pouvoirs de glace, d’illusion et de restauration de Water.",
        mark1: "ralenti",
        boon1: "subit moins de dégâts",
        pair: ["Chilled, puis Rooted : d’abord ralenti, puis immobilisé.", "Resistance et Endurance rendent un groupe difficile à abattre."]
      },
      air: {
        line: "Vous laissez Air guider votre chemin au lieu d’imposer votre volonté au monde.",
        mark1: "subit plus de dégâts physiques",
        boon1: "se déplace plus vite",
        pair: ["Un ennemi Charged subit davantage de chaque arme, et Firepower y ajoute encore.", "Stasis maintient un ennemi Charged plus longtemps."]
      },
      life: {
        line: "Vous célébrez la Life en protégeant toutes ses formes, cultures et points de vue variés.",
        mark1: "subit des dégâts dans le temps",
        boon1: "la vie se régénère plus vite",
        pair: ["Poisoned et Burning usent un ennemi de concert.", "Endurance donne plus de vie ; Recovery la restaure."]
      }
    }
  },

  es: {
    ui: {
      onFoes: "A los enemigos:",
      toAllies: "A los aliados:",
      classes: "Clases:",
      virtue: "Virtud",
      powerDrawn: "Poder del que extrae",
      leavesFoes: "Deja a los enemigos",
      lendsAllies: "Presta a los aliados",
      abilities: "Habilidades que puede aprender cualquier clase de %E",
      strongerBeside: "Más fuerte junto a",
      classesToCome: "Clases por venir",
      notPlayable: 'Ninguna se puede jugar todavía. <a href="../quiz/">Afronta la Prueba</a> para desbloquear la carta de cada clase.',
      close: "Cerrar",
      elementOf: "%E, el elemento de %V",
      show: "Mostrar %E",
      prevElement: "Elemento anterior: %E",
      nextElement: "Elemento siguiente: %E"
    },
    roles: { Tank: "Tanque", Melee: "Cuerpo a cuerpo", Ranged: "Distancia", Healer: "Sanador", Damage: "Daño", Support: "Apoyo", Control: "Control" },
    el: {
      light: {
        line: "Difundes la Light protectora por el mundo, aliviando el sufrimiento y la pérdida.",
        mark1: "los efectos nocivos duran más",
        boon1: "todos los atributos aumentados",
        pair: ["Stasis mantiene a un enemigo Burning durante más tiempo.", "Stasis mantiene ralentizado más tiempo a un enemigo Chilled."]
      },
      fire: {
        line: "Usas la Fire mágica como herramienta para castigar a quienes cometen crímenes.",
        mark1: "recibe daño con el tiempo",
        boon1: "inflige más daño",
        pair: ["Burning y Poisoned desgastan juntos a un enemigo.", "Perception acierta el golpe; Firepower lo hace contar."]
      },
      earth: {
        line: "La lógica y la razón te guían hacia el uso correcto de las poderosas fuerzas de Earth.",
        mark1: "inmovilizado en el sitio",
        boon1: "acierta más a menudo",
        pair: ["Chilled y luego Rooted: primero ralentizado, luego inmovilizado.", "Perception acierta el golpe; Firepower lo hace contar."]
      },
      shadow: {
        line: "El cambio exige sacrificio y libera el poder de Shadow.",
        mark1: "recibe más daño mágico",
        boon1: "más salud",
        pair: ["Stasis mantiene a un enemigo Unstable durante más tiempo.", "Endurance da más salud; Resistance la hace durar."]
      },
      water: {
        line: "Resistes el mal con los poderes de hielo, ilusión y restauración de Water.",
        mark1: "ralentizado",
        boon1: "recibe menos daño",
        pair: ["Chilled y luego Rooted: primero ralentizado, luego inmovilizado.", "Resistance y Endurance hacen que un grupo sea difícil de derribar."]
      },
      air: {
        line: "Dejas que Air guíe tu camino en lugar de imponer tu voluntad al mundo.",
        mark1: "recibe más daño físico",
        boon1: "se mueve más rápido",
        pair: ["Un enemigo Charged recibe más de cada arma, y Firepower lo aumenta aún más.", "Stasis mantiene a un enemigo Charged durante más tiempo."]
      },
      life: {
        line: "Celebras la Life protegiendo todas sus variadas formas, culturas y puntos de vista.",
        mark1: "recibe daño con el tiempo",
        boon1: "la salud se recupera más rápido",
        pair: ["Poisoned y Burning desgastan juntos a un enemigo.", "Endurance da más salud; Recovery la rellena."]
      }
    }
  },

  ja: {
    ui: {
      onFoes: "敵に：",
      toAllies: "味方に：",
      classes: "クラス：",
      virtue: "美徳",
      powerDrawn: "引き出す力",
      leavesFoes: "敵に与える",
      lendsAllies: "味方に与える",
      abilities: "%E のどのクラスも習得できるアビリティ",
      strongerBeside: "並ぶと強い相手",
      classesToCome: "今後登場するクラス",
      notPlayable: 'まだどのクラスもプレイできない。<a href="../quiz/">試練に挑む</a>と、各クラスのカードが解放される。',
      close: "閉じる",
      elementOf: "%E、%V の元素",
      show: "%E を表示",
      prevElement: "前の元素：%E",
      nextElement: "次の元素：%E"
    },
    roles: { Tank: "タンク", Melee: "近接", Ranged: "遠隔", Healer: "ヒーラー", Damage: "ダメージ", Support: "サポート", Control: "コントロール" },
    el: {
      light: {
        line: "あなたは守りの Light を世界に広め、苦しみと喪失を和らげる。",
        mark1: "不利な効果が長く続く",
        boon1: "すべての能力値が上がる",
        pair: ["Stasis は敵の Burning を長く持続させる。", "Stasis は Chilled の敵の鈍化を長く持続させる。"]
      },
      fire: {
        line: "あなたは魔法の Fire を道具として用い、罪を犯した者を罰する。",
        mark1: "継続してダメージを受ける",
        boon1: "与えるダメージが増える",
        pair: ["Burning と Poisoned は共に敵を削っていく。", "Perception が攻撃を当て、Firepower がその一撃を重くする。"]
      },
      earth: {
        line: "論理と理性が、Earth の強大な力の正しい用い方へとあなたを導く。",
        mark1: "その場に拘束される",
        boon1: "命中する頻度が上がる",
        pair: ["Chilled のあと Rooted：まず鈍化させ、次に拘束する。", "Perception が攻撃を当て、Firepower がその一撃を重くする。"]
      },
      shadow: {
        line: "変化には犠牲が要り、その犠牲が Shadow の力を解き放つ。",
        mark1: "魔法ダメージを多く受ける",
        boon1: "体力が増える",
        pair: ["Stasis は敵の Unstable を長く持続させる。", "Endurance が体力を増やし、Resistance がそれを長持ちさせる。"]
      },
      water: {
        line: "あなたは Water の氷・幻影・回復の力で悪に抗う。",
        mark1: "鈍化する",
        boon1: "受けるダメージが減る",
        pair: ["Chilled のあと Rooted：まず鈍化させ、次に拘束する。", "Resistance と Endurance がパーティを倒れにくくする。"]
      },
      air: {
        line: "あなたは世界に意志を押しつけるのではなく、Air に道を導かせる。",
        mark1: "物理ダメージを多く受ける",
        boon1: "移動が速くなる",
        pair: ["Charged の敵はあらゆる武器から多くを受け、Firepower がさらに上乗せする。", "Stasis は敵の Charged を長く持続させる。"]
      },
      life: {
        line: "あなたは Life を讃え、その多様な姿・文化・考え方のすべてを守る。",
        mark1: "継続してダメージを受ける",
        boon1: "体力の回復が速くなる",
        pair: ["Poisoned と Burning は共に敵を削っていく。", "Endurance が体力を増やし、Recovery がそれを満たす。"]
      }
    }
  },

  ko: {
    ui: {
      onFoes: "적에게:",
      toAllies: "아군에게:",
      classes: "클래스:",
      virtue: "미덕",
      powerDrawn: "끌어오는 힘",
      leavesFoes: "적에게 남기는 것",
      lendsAllies: "아군에게 빌려주는 것",
      abilities: "모든 %E 클래스가 배울 수 있는 능력",
      strongerBeside: "함께하면 강한 원소",
      classesToCome: "추가될 클래스",
      notPlayable: '아직 플레이할 수 있는 클래스는 없습니다. <a href="../quiz/">시련에 도전</a>하여 각 클래스의 카드를 해제하세요.',
      close: "닫기",
      elementOf: "%E, %V의 원소",
      show: "%E 보기",
      prevElement: "이전 원소: %E",
      nextElement: "다음 원소: %E"
    },
    roles: { Tank: "탱커", Melee: "근접", Ranged: "원거리", Healer: "힐러", Damage: "딜러", Support: "서포터", Control: "컨트롤" },
    el: {
      light: {
        line: "당신은 보호의 Light를 세상에 퍼뜨려 고통과 상실을 달랩니다.",
        mark1: "해로운 효과가 더 오래 지속됩니다",
        boon1: "모든 능력치가 상승합니다",
        pair: ["Stasis는 적의 Burning을 더 오래 유지시킵니다.", "Stasis는 Chilled 상태인 적의 둔화를 더 오래 유지시킵니다."]
      },
      fire: {
        line: "당신은 마법의 Fire를 도구로 삼아 죄를 저지른 자를 벌합니다.",
        mark1: "지속적으로 피해를 입습니다",
        boon1: "더 많은 피해를 입힙니다",
        pair: ["Burning과 Poisoned가 함께 적을 깎아냅니다.", "Perception이 공격을 맞히고, Firepower가 그 일격을 묵직하게 합니다."]
      },
      earth: {
        line: "논리와 이성이 Earth의 강력한 힘을 올바르게 쓰도록 당신을 이끕니다.",
        mark1: "제자리에 묶입니다",
        boon1: "더 자주 적중합니다",
        pair: ["Chilled 다음 Rooted: 먼저 둔화시키고, 그다음 묶습니다.", "Perception이 공격을 맞히고, Firepower가 그 일격을 묵직하게 합니다."]
      },
      shadow: {
        line: "변화에는 희생이 필요하며, 그 희생이 Shadow의 힘을 열어 줍니다.",
        mark1: "마법 피해를 더 많이 입습니다",
        boon1: "체력이 늘어납니다",
        pair: ["Stasis는 적의 Unstable을 더 오래 유지시킵니다.", "Endurance는 체력을 늘리고, Resistance는 그것을 오래가게 합니다."]
      },
      water: {
        line: "당신은 Water의 얼음, 환영, 회복의 힘으로 악에 맞섭니다.",
        mark1: "둔화됩니다",
        boon1: "더 적은 피해를 입습니다",
        pair: ["Chilled 다음 Rooted: 먼저 둔화시키고, 그다음 묶습니다.", "Resistance와 Endurance는 파티를 쓰러뜨리기 어렵게 만듭니다."]
      },
      air: {
        line: "당신은 세상에 뜻을 강요하기보다 Air가 당신의 길을 이끌도록 맡깁니다.",
        mark1: "물리 피해를 더 많이 입습니다",
        boon1: "더 빠르게 이동합니다",
        pair: ["Charged 상태인 적은 모든 무기로부터 더 많은 피해를 입으며, Firepower가 거기에 더해집니다.", "Stasis는 적의 Charged를 더 오래 유지시킵니다."]
      },
      life: {
        line: "당신은 Life를 기리며 그 다양한 형태와 문화, 관점 모두를 지킵니다.",
        mark1: "지속적으로 피해를 입습니다",
        boon1: "체력이 더 빠르게 회복됩니다",
        pair: ["Poisoned와 Burning이 함께 적을 깎아냅니다.", "Endurance는 체력을 늘리고, Recovery가 그것을 채웁니다."]
      }
    }
  },

  de: {
    ui: {
      onFoes: "Bei Feinden:",
      toAllies: "Für Verbündete:",
      classes: "Klassen:",
      virtue: "Tugend",
      powerDrawn: "Genutzte Kraft",
      leavesFoes: "Hinterlässt bei Feinden",
      lendsAllies: "Leiht Verbündeten",
      abilities: "Fähigkeiten, die jede %E-Klasse erlernen kann",
      strongerBeside: "Stärker an der Seite von",
      classesToCome: "Kommende Klassen",
      notPlayable: 'Noch keine ist spielbar. <a href="../quiz/">Legen Sie die Prüfung ab</a>, um die Karte jeder Klasse freizuschalten.',
      close: "Schließen",
      elementOf: "%E, das Element von %V",
      show: "%E anzeigen",
      prevElement: "Vorheriges Element: %E",
      nextElement: "Nächstes Element: %E"
    },
    roles: { Tank: "Tank", Melee: "Nahkampf", Ranged: "Fernkampf", Healer: "Heiler", Damage: "Schaden", Support: "Unterstützung", Control: "Kontrolle" },
    el: {
      light: {
        line: "Sie verbreiten die schützende Light in der Welt und lindern Leid und Verlust.",
        mark1: "schädliche Effekte halten länger an",
        boon1: "alle Attribute erhöht",
        pair: ["Stasis hält einen Burning-Feind länger.", "Stasis hält die Verlangsamung eines Chilled-Feindes länger."]
      },
      fire: {
        line: "Sie nutzen die magische Fire als Werkzeug, um jene zu bestrafen, die Verbrechen begehen.",
        mark1: "erleidet Schaden über Zeit",
        boon1: "fügt mehr Schaden zu",
        pair: ["Burning und Poisoned zermürben einen Feind gemeinsam.", "Perception lässt den Schlag treffen; Firepower macht ihn wuchtig."]
      },
      earth: {
        line: "Logik und Vernunft leiten Sie zum rechten Gebrauch der mächtigen Kräfte von Earth.",
        mark1: "an Ort und Stelle festgesetzt",
        boon1: "trifft häufiger",
        pair: ["Erst Chilled, dann Rooted: erst verlangsamt, dann festgesetzt.", "Perception lässt den Schlag treffen; Firepower macht ihn wuchtig."]
      },
      shadow: {
        line: "Wandel verlangt Opfer, und das Opfer entfesselt die Macht von Shadow.",
        mark1: "erleidet mehr magischen Schaden",
        boon1: "mehr Lebenspunkte",
        pair: ["Stasis hält einen Unstable-Feind länger.", "Endurance gibt mehr Leben; Resistance lässt es überdauern."]
      },
      water: {
        line: "Sie widerstehen dem Bösen mit den Kräften von Water: Eis, Illusion und Wiederherstellung.",
        mark1: "verlangsamt",
        boon1: "erleidet weniger Schaden",
        pair: ["Erst Chilled, dann Rooted: erst verlangsamt, dann festgesetzt.", "Resistance und Endurance machen eine Gruppe schwer zu Fall zu bringen."]
      },
      air: {
        line: "Sie lassen Air Ihren Weg leiten, statt der Welt Ihren Willen aufzuzwingen.",
        mark1: "erleidet mehr physischen Schaden",
        boon1: "bewegt sich schneller",
        pair: ["Ein Charged-Feind erleidet mehr von jeder Waffe, und Firepower legt noch nach.", "Stasis hält einen Charged-Feind länger."]
      },
      life: {
        line: "Sie feiern die Life, indem Sie all ihre vielfältigen Formen, Kulturen und Sichtweisen schützen.",
        mark1: "erleidet Schaden über Zeit",
        boon1: "Leben regeneriert sich schneller",
        pair: ["Poisoned und Burning zermürben einen Feind gemeinsam.", "Endurance gibt mehr Leben; Recovery stellt es wieder her."]
      }
    }
  },

  ru: {
    ui: {
      onFoes: "По врагам:",
      toAllies: "Союзникам:",
      classes: "Классы:",
      virtue: "Добродетель",
      powerDrawn: "Используемая сила",
      leavesFoes: "Оставляет врагам",
      lendsAllies: "Даёт союзникам",
      abilities: "Способности, которые может освоить любой класс %E",
      strongerBeside: "Сильнее рядом с",
      classesToCome: "Будущие классы",
      notPlayable: 'Пока ни один класс не доступен для игры. <a href="../quiz/">Пройдите Испытание</a>, чтобы открыть карту каждого класса.',
      close: "Закрыть",
      elementOf: "%E, элемент %V",
      show: "Показать %E",
      prevElement: "Предыдущий элемент: %E",
      nextElement: "Следующий элемент: %E"
    },
    roles: { Tank: "Танк", Melee: "Ближний бой", Ranged: "Дальний бой", Healer: "Лекарь", Damage: "Урон", Support: "Поддержка", Control: "Контроль" },
    el: {
      light: {
        line: "Вы несёте защитный Light по миру, облегчая страдание и утрату.",
        mark1: "вредные эффекты длятся дольше",
        boon1: "все характеристики повышены",
        pair: ["Stasis продлевает Burning у врага.", "Stasis дольше удерживает замедление у врага с Chilled."]
      },
      fire: {
        line: "Вы используете магический Fire как орудие, чтобы карать тех, кто совершает преступления.",
        mark1: "получает урон со временем",
        boon1: "наносит больше урона",
        pair: ["Burning и Poisoned вместе изматывают врага.", "Perception помогает удару попасть, а Firepower делает его весомым."]
      },
      earth: {
        line: "Логика и разум ведут вас к верному применению могучих сил Earth.",
        mark1: "обездвижен на месте",
        boon1: "попадает чаще",
        pair: ["Сначала Chilled, затем Rooted: сперва замедлить, потом обездвижить.", "Perception помогает удару попасть, а Firepower делает его весомым."]
      },
      shadow: {
        line: "Перемены требуют жертвы, и жертва высвобождает мощь Shadow.",
        mark1: "получает больше магического урона",
        boon1: "больше здоровья",
        pair: ["Stasis продлевает Unstable у врага.", "Endurance даёт больше здоровья, а Resistance продлевает его."]
      },
      water: {
        line: "Вы противостоите злу силами льда, иллюзий и восстановления Water.",
        mark1: "замедлен",
        boon1: "получает меньше урона",
        pair: ["Сначала Chilled, затем Rooted: сперва замедлить, потом обездвижить.", "Resistance и Endurance делают отряд трудным для победы."]
      },
      air: {
        line: "Вы позволяете Air вести ваш путь, а не навязываете миру свою волю.",
        mark1: "получает больше физического урона",
        boon1: "передвигается быстрее",
        pair: ["Враг с Charged получает больше от любого оружия, а Firepower добавляет ещё.", "Stasis продлевает Charged у врага."]
      },
      life: {
        line: "Вы чтите Life, оберегая все её многообразные формы, культуры и взгляды.",
        mark1: "получает урон со временем",
        boon1: "здоровье восстанавливается быстрее",
        pair: ["Poisoned и Burning вместе изматывают врага.", "Endurance даёт больше здоровья, а Recovery восполняет его."]
      }
    }
  },

  pl: {
    ui: {
      onFoes: "Na wrogach:",
      toAllies: "Dla sojuszników:",
      classes: "Klasy:",
      virtue: "Cnota",
      powerDrawn: "Czerpana moc",
      leavesFoes: "Zostawia wrogom",
      lendsAllies: "Użycza sojusznikom",
      abilities: "Zdolności, których może nauczyć się każda klasa %E",
      strongerBeside: "Silniejszy u boku",
      classesToCome: "Nadchodzące klasy",
      notPlayable: 'Żadnej nie można jeszcze zagrać. <a href="../quiz/">Podejmij Próbę</a>, aby odblokować kartę każdej klasy.',
      close: "Zamknij",
      elementOf: "%E, żywioł %V",
      show: "Pokaż %E",
      prevElement: "Poprzedni żywioł: %E",
      nextElement: "Następny żywioł: %E"
    },
    roles: { Tank: "Tank", Melee: "Walka wręcz", Ranged: "Dystans", Healer: "Uzdrowiciel", Damage: "Obrażenia", Support: "Wsparcie", Control: "Kontrola" },
    el: {
      light: {
        line: "Rozsiewasz ochronne Light po świecie, łagodząc cierpienie i stratę.",
        mark1: "szkodliwe efekty trwają dłużej",
        boon1: "wszystkie atrybuty zwiększone",
        pair: ["Stasis utrzymuje Burning u wroga dłużej.", "Stasis dłużej utrzymuje spowolnienie u wroga z Chilled."]
      },
      fire: {
        line: "Używasz magicznego Fire jako narzędzia, by karać tych, którzy popełniają zbrodnie.",
        mark1: "otrzymuje obrażenia w czasie",
        boon1: "zadaje więcej obrażeń",
        pair: ["Burning i Poisoned razem wyniszczają wroga.", "Perception sprawia, że cios trafia; Firepower nadaje mu wagę."]
      },
      earth: {
        line: "Logika i rozum prowadzą cię ku właściwemu użyciu potężnych sił Earth.",
        mark1: "unieruchomiony w miejscu",
        boon1: "trafia częściej",
        pair: ["Chilled, potem Rooted: najpierw spowolnij, potem unieruchom.", "Perception sprawia, że cios trafia; Firepower nadaje mu wagę."]
      },
      shadow: {
        line: "Zmiana wymaga poświęcenia i uwalnia moc Shadow.",
        mark1: "otrzymuje więcej obrażeń magicznych",
        boon1: "więcej zdrowia",
        pair: ["Stasis utrzymuje Unstable u wroga dłużej.", "Endurance daje więcej zdrowia; Resistance sprawia, że się utrzymuje."]
      },
      water: {
        line: "Przeciwstawiasz się złu dzięki mocom lodu, iluzji i odnowy Water.",
        mark1: "spowolniony",
        boon1: "otrzymuje mniej obrażeń",
        pair: ["Chilled, potem Rooted: najpierw spowolnij, potem unieruchom.", "Resistance i Endurance sprawiają, że drużynę trudno powalić."]
      },
      air: {
        line: "Pozwalasz, by Air wskazywał ci drogę, zamiast narzucać światu swoją wolę.",
        mark1: "otrzymuje więcej obrażeń fizycznych",
        boon1: "porusza się szybciej",
        pair: ["Wróg z Charged otrzymuje więcej od każdej broni, a Firepower dokłada jeszcze.", "Stasis utrzymuje Charged u wroga dłużej."]
      },
      life: {
        line: "Czcisz Life, chroniąc wszystkie jej różnorodne formy, kultury i punkty widzenia.",
        mark1: "otrzymuje obrażenia w czasie",
        boon1: "zdrowie regeneruje się szybciej",
        pair: ["Poisoned i Burning razem wyniszczają wroga.", "Endurance daje więcej zdrowia; Recovery je uzupełnia."]
      }
    }
  },

  pt: {
    ui: {
      onFoes: "Nos inimigos:",
      toAllies: "Aos aliados:",
      classes: "Classes:",
      virtue: "Virtude",
      powerDrawn: "Poder utilizado",
      leavesFoes: "Deixa nos inimigos",
      lendsAllies: "Empresta aos aliados",
      abilities: "Habilidades que qualquer classe de %E pode aprender",
      strongerBeside: "Mais forte ao lado de",
      classesToCome: "Classes por vir",
      notPlayable: 'Nenhuma pode ser jogada ainda. <a href="../quiz/">Encare a Prova</a> para desbloquear a carta de cada classe.',
      close: "Fechar",
      elementOf: "%E, o elemento de %V",
      show: "Mostrar %E",
      prevElement: "Elemento anterior: %E",
      nextElement: "Próximo elemento: %E"
    },
    roles: { Tank: "Tank", Melee: "Corpo a corpo", Ranged: "Distância", Healer: "Curandeiro", Damage: "Dano", Support: "Suporte", Control: "Controle" },
    el: {
      light: {
        line: "Você espalha a Light protetora pelo mundo, aliviando o sofrimento e a perda.",
        mark1: "efeitos nocivos duram mais",
        boon1: "todos os atributos aumentados",
        pair: ["Stasis mantém um inimigo Burning por mais tempo.", "Stasis mantém um inimigo Chilled lento por mais tempo."]
      },
      fire: {
        line: "Você usa a Fire mágica como ferramenta para punir aqueles que cometem crimes.",
        mark1: "sofre dano ao longo do tempo",
        boon1: "causa mais dano",
        pair: ["Burning e Poisoned desgastam um inimigo juntos.", "Perception acerta o golpe; Firepower o torna decisivo."]
      },
      earth: {
        line: "A lógica e a razão guiam você ao uso correto das poderosas forças de Earth.",
        mark1: "preso no lugar",
        boon1: "acerta com mais frequência",
        pair: ["Chilled e depois Rooted: primeiro lento, depois preso.", "Perception acerta o golpe; Firepower o torna decisivo."]
      },
      shadow: {
        line: "A mudança exige sacrifício e libera o poder de Shadow.",
        mark1: "sofre mais dano mágico",
        boon1: "mais vida",
        pair: ["Stasis mantém um inimigo Unstable por mais tempo.", "Endurance dá mais vida; Resistance a faz durar."]
      },
      water: {
        line: "Você resiste ao mal com os poderes de gelo, ilusão e restauração de Water.",
        mark1: "lento",
        boon1: "sofre menos dano",
        pair: ["Chilled e depois Rooted: primeiro lento, depois preso.", "Resistance e Endurance tornam um grupo difícil de derrubar."]
      },
      air: {
        line: "Você deixa Air guiar o seu caminho em vez de impor sua vontade ao mundo.",
        mark1: "sofre mais dano físico",
        boon1: "move-se mais rápido",
        pair: ["Um inimigo Charged sofre mais de cada arma, e Firepower reforça ainda mais.", "Stasis mantém um inimigo Charged por mais tempo."]
      },
      life: {
        line: "Você celebra a Life protegendo todas as suas variadas formas, culturas e pontos de vista.",
        mark1: "sofre dano ao longo do tempo",
        boon1: "a vida se regenera mais rápido",
        pair: ["Poisoned e Burning desgastam um inimigo juntos.", "Endurance dá mais vida; Recovery a reabastece."]
      }
    }
  },

  uk: {
    ui: {
      onFoes: "По ворогах:",
      toAllies: "Союзникам:",
      classes: "Класи:",
      virtue: "Чеснота",
      powerDrawn: "Використовувана сила",
      leavesFoes: "Залишає ворогам",
      lendsAllies: "Дає союзникам",
      abilities: "Здібності, які може опанувати будь-який клас %E",
      strongerBeside: "Сильніший поруч із",
      classesToCome: "Майбутні класи",
      notPlayable: 'Поки жоден клас не доступний для гри. <a href="../quiz/">Пройдіть Випробування</a>, щоб відкрити карту кожного класу.',
      close: "Закрити",
      elementOf: "%E, елемент %V",
      show: "Показати %E",
      prevElement: "Попередній елемент: %E",
      nextElement: "Наступний елемент: %E"
    },
    roles: { Tank: "Танк", Melee: "Ближній бій", Ranged: "Дальній бій", Healer: "Цілитель", Damage: "Шкода", Support: "Підтримка", Control: "Контроль" },
    el: {
      light: {
        line: "Ви несете захисний Light світом, полегшуючи страждання та втрату.",
        mark1: "шкідливі ефекти тривають довше",
        boon1: "усі характеристики підвищено",
        pair: ["Stasis продовжує Burning у ворога.", "Stasis довше утримує сповільнення у ворога з Chilled."]
      },
      fire: {
        line: "Ви використовуєте магічний Fire як знаряддя, щоб карати тих, хто чинить злочини.",
        mark1: "отримує шкоду з часом",
        boon1: "завдає більше шкоди",
        pair: ["Burning і Poisoned разом виснажують ворога.", "Perception допомагає удару влучити, а Firepower робить його вагомим."]
      },
      earth: {
        line: "Логіка і розум ведуть вас до правильного застосування могутніх сил Earth.",
        mark1: "знерухомлений на місці",
        boon1: "влучає частіше",
        pair: ["Спершу Chilled, потім Rooted: спочатку сповільнити, потім знерухомити.", "Perception допомагає удару влучити, а Firepower робить його вагомим."]
      },
      shadow: {
        line: "Зміни вимагають жертви, і жертва вивільняє міць Shadow.",
        mark1: "отримує більше магічної шкоди",
        boon1: "більше здоров’я",
        pair: ["Stasis продовжує Unstable у ворога.", "Endurance дає більше здоров’я, а Resistance продовжує його."]
      },
      water: {
        line: "Ви протистоїте злу силами льоду, ілюзій та відновлення Water.",
        mark1: "сповільнений",
        boon1: "отримує менше шкоди",
        pair: ["Спершу Chilled, потім Rooted: спочатку сповільнити, потім знерухомити.", "Resistance і Endurance роблять загін важким для подолання."]
      },
      air: {
        line: "Ви дозволяєте Air вести ваш шлях, а не нав’язуєте світові свою волю.",
        mark1: "отримує більше фізичної шкоди",
        boon1: "пересувається швидше",
        pair: ["Ворог із Charged отримує більше від будь-якої зброї, а Firepower додає ще.", "Stasis продовжує Charged у ворога."]
      },
      life: {
        line: "Ви вшановуєте Life, оберігаючи всі її розмаїті форми, культури та погляди.",
        mark1: "отримує шкоду з часом",
        boon1: "здоров’я відновлюється швидше",
        pair: ["Poisoned і Burning разом виснажують ворога.", "Endurance дає більше здоров’я, а Recovery поповнює його."]
      }
    }
  },

  "zh-HK": {
    ui: {
      onFoes: "對敵人：",
      toAllies: "對盟友：",
      classes: "職業：",
      virtue: "美德",
      powerDrawn: "所汲取的力量",
      leavesFoes: "留給敵人",
      lendsAllies: "借予盟友",
      abilities: "任何 %E 職業都可習得的技能",
      strongerBeside: "並肩更強",
      classesToCome: "即將登場的職業",
      notPlayable: '尚無職業可供遊玩。<a href="../quiz/">接受試煉</a>，以解鎖每個職業的卡牌。',
      close: "關閉",
      elementOf: "%E，應和 %V 的元素",
      show: "查看 %E",
      prevElement: "上一個元素：%E",
      nextElement: "下一個元素：%E"
    },
    roles: { Tank: "坦克", Melee: "近戰", Ranged: "遠程", Healer: "治療", Damage: "輸出", Support: "輔助", Control: "控制" },
    el: {
      light: {
        line: "你將守護之 Light 播撒於世間，撫平苦難與失去。",
        mark1: "不良狀態持續更久",
        boon1: "全屬性提升",
        pair: ["Stasis 讓敵人的 Burning 持續更久。", "Stasis 讓 Chilled 敵人的減速持續更久。"]
      },
      fire: {
        line: "你將魔法之 Fire 作為工具，懲罰那些犯下罪行的人。",
        mark1: "持續受到傷害",
        boon1: "造成更多傷害",
        pair: ["Burning 與 Poisoned 一同消磨敵人。", "Perception 讓攻擊命中，Firepower 讓其更具威力。"]
      },
      earth: {
        line: "邏輯與理性指引你恰當地運用 Earth 的強大力量。",
        mark1: "被固定在原地",
        boon1: "命中更頻繁",
        pair: ["先 Chilled 再 Rooted：先減速，後定身。", "Perception 讓攻擊命中，Firepower 讓其更具威力。"]
      },
      shadow: {
        line: "改變需要犧牲，而犧牲解鎖 Shadow 的力量。",
        mark1: "受到更多魔法傷害",
        boon1: "生命值更高",
        pair: ["Stasis 讓敵人的 Unstable 持續更久。", "Endurance 提升生命值，Resistance 讓其更持久。"]
      },
      water: {
        line: "你以 Water 的冰霜、幻象與恢復之力抵禦邪惡。",
        mark1: "被減速",
        boon1: "受到更少傷害",
        pair: ["先 Chilled 再 Rooted：先減速，後定身。", "Resistance 與 Endurance 讓隊伍難以被擊倒。"]
      },
      air: {
        line: "你讓 Air 指引你的道路，而非將自己的意志強加於世界。",
        mark1: "受到更多物理傷害",
        boon1: "移動更快",
        pair: ["處於 Charged 的敵人受到各類武器更多傷害，Firepower 更會火上加油。", "Stasis 讓敵人的 Charged 持續更久。"]
      },
      life: {
        line: "你禮讚 Life，守護它一切多樣的形態、文化與觀點。",
        mark1: "持續受到傷害",
        boon1: "生命恢復更快",
        pair: ["Poisoned 與 Burning 一同消磨敵人。", "Endurance 提升生命值，Recovery 讓其回滿。"]
      }
    }
  },

  th: {
    ui: {
      onFoes: "ต่อศัตรู:",
      toAllies: "ต่อพันธมิตร:",
      classes: "คลาส:",
      virtue: "คุณธรรม",
      powerDrawn: "พลังที่ดึงมาใช้",
      leavesFoes: "ฝากไว้แก่ศัตรู",
      lendsAllies: "มอบให้พันธมิตร",
      abilities: "ความสามารถที่คลาส %E ใดก็เรียนรู้ได้",
      strongerBeside: "แข็งแกร่งขึ้นเมื่ออยู่เคียงข้าง",
      classesToCome: "คลาสที่กำลังจะมา",
      notPlayable: 'ยังไม่มีคลาสใดให้เล่นได้ <a href="../quiz/">เผชิญบททดสอบ</a> เพื่อปลดล็อกการ์ดของแต่ละคลาส',
      close: "ปิด",
      elementOf: "%E ธาตุแห่ง %V",
      show: "แสดง %E",
      prevElement: "ธาตุก่อนหน้า: %E",
      nextElement: "ธาตุถัดไป: %E"
    },
    roles: { Tank: "แทงก์", Melee: "ประชิด", Ranged: "ระยะไกล", Healer: "ผู้รักษา", Damage: "ความเสียหาย", Support: "สนับสนุน", Control: "ควบคุม" },
    el: {
      light: {
        line: "เจ้าแผ่ Light แห่งการปกป้องไปทั่วโลก บรรเทาความทุกข์และการสูญเสีย",
        mark1: "ผลร้ายคงอยู่นานขึ้น",
        boon1: "เพิ่มทุกค่าพลัง",
        pair: ["Stasis ทำให้ศัตรูติด Burning นานขึ้น", "Stasis ทำให้ศัตรูที่ติด Chilled ถูกชะลอนานขึ้น"]
      },
      fire: {
        line: "เจ้าใช้ Fire เวทมนตร์เป็นเครื่องมือลงโทษผู้ที่ก่ออาชญากรรม",
        mark1: "รับความเสียหายต่อเนื่อง",
        boon1: "สร้างความเสียหายมากขึ้น",
        pair: ["Burning และ Poisoned ร่วมกันบั่นทอนศัตรู", "Perception ทำให้โจมตีเข้าเป้า Firepower ทำให้หนักหน่วง"]
      },
      earth: {
        line: "ตรรกะและเหตุผลนำทางเจ้าสู่การใช้พลังอันทรงอานุภาพของ Earth อย่างเหมาะสม",
        mark1: "ถูกตรึงอยู่กับที่",
        boon1: "โจมตีเข้าเป้าบ่อยขึ้น",
        pair: ["Chilled แล้วจึง Rooted: ชะลอก่อน แล้วจึงตรึงไว้", "Perception ทำให้โจมตีเข้าเป้า Firepower ทำให้หนักหน่วง"]
      },
      shadow: {
        line: "การเปลี่ยนแปลงต้องอาศัยการเสียสละ และการเสียสละปลดปล่อยพลังของ Shadow",
        mark1: "รับความเสียหายเวทมากขึ้น",
        boon1: "พลังชีวิตมากขึ้น",
        pair: ["Stasis ทำให้ศัตรูติด Unstable นานขึ้น", "Endurance เพิ่มพลังชีวิต Resistance ทำให้คงอยู่นาน"]
      },
      water: {
        line: "เจ้าต้านทานความชั่วร้ายด้วยพลังน้ำแข็ง มายา และการฟื้นฟูของ Water",
        mark1: "ถูกชะลอ",
        boon1: "รับความเสียหายน้อยลง",
        pair: ["Chilled แล้วจึง Rooted: ชะลอก่อน แล้วจึงตรึงไว้", "Resistance และ Endurance ทำให้ปาร์ตีถูกโค่นได้ยาก"]
      },
      air: {
        line: "เจ้าปล่อยให้ Air นำทางเจ้า แทนที่จะยัดเยียดเจตจำนงของตนแก่โลก",
        mark1: "รับความเสียหายกายภาพมากขึ้น",
        boon1: "เคลื่อนที่เร็วขึ้น",
        pair: ["ศัตรูที่ติด Charged รับความเสียหายจากทุกอาวุธมากขึ้น และ Firepower ยิ่งเสริมเข้าไปอีก", "Stasis ทำให้ศัตรูติด Charged นานขึ้น"]
      },
      life: {
        line: "เจ้าเชิดชู Life ด้วยการปกป้องทุกรูปแบบ วัฒนธรรม และมุมมองอันหลากหลายของมัน",
        mark1: "รับความเสียหายต่อเนื่อง",
        boon1: "พลังชีวิตฟื้นเร็วขึ้น",
        pair: ["Poisoned และ Burning ร่วมกันบั่นทอนศัตรู", "Endurance เพิ่มพลังชีวิต Recovery เติมกลับให้เต็ม"]
      }
    }
  },

  ms: {
    ui: {
      onFoes: "Pada musuh:",
      toAllies: "Kepada sekutu:",
      classes: "Kelas:",
      virtue: "Keutamaan",
      powerDrawn: "Kuasa yang digunakan",
      leavesFoes: "Meninggalkan pada musuh",
      lendsAllies: "Memberi sekutu",
      abilities: "Kebolehan yang boleh dipelajari oleh mana-mana kelas %E",
      strongerBeside: "Lebih kuat di sisi",
      classesToCome: "Kelas akan datang",
      notPlayable: 'Belum ada yang boleh dimainkan. <a href="../quiz/">Hadapi Ujian</a> untuk membuka kad setiap kelas.',
      close: "Tutup",
      elementOf: "%E, unsur %V",
      show: "Tunjuk %E",
      prevElement: "Unsur sebelumnya: %E",
      nextElement: "Unsur seterusnya: %E"
    },
    roles: { Tank: "Tank", Melee: "Jarak dekat", Ranged: "Jarak jauh", Healer: "Penyembuh", Damage: "Kerosakan", Support: "Sokongan", Control: "Kawalan" },
    el: {
      light: {
        line: "Anda menyebarkan Light pelindung ke seluruh dunia, meredakan penderitaan dan kehilangan.",
        mark1: "kesan buruk bertahan lebih lama",
        boon1: "semua atribut dinaikkan",
        pair: ["Stasis mengekalkan musuh Burning lebih lama.", "Stasis mengekalkan musuh Chilled diperlahankan lebih lama."]
      },
      fire: {
        line: "Anda menggunakan Fire sakti sebagai alat untuk menghukum mereka yang melakukan jenayah.",
        mark1: "menerima kerosakan dari semasa ke semasa",
        boon1: "memberikan lebih banyak kerosakan",
        pair: ["Burning dan Poisoned melemahkan musuh bersama-sama.", "Perception mengenakan pukulan; Firepower menjadikannya berkesan."]
      },
      earth: {
        line: "Logik dan akal membimbing anda ke penggunaan wajar kuasa hebat Earth.",
        mark1: "ditahan di tempat",
        boon1: "mengenai lebih kerap",
        pair: ["Chilled, kemudian Rooted: diperlahankan dahulu, kemudian ditahan.", "Perception mengenakan pukulan; Firepower menjadikannya berkesan."]
      },
      shadow: {
        line: "Perubahan menuntut pengorbanan dan membuka kuasa Shadow.",
        mark1: "menerima lebih banyak kerosakan sakti",
        boon1: "lebih banyak nyawa",
        pair: ["Stasis mengekalkan musuh Unstable lebih lama.", "Endurance memberi lebih banyak nyawa; Resistance menjadikannya kekal."]
      },
      water: {
        line: "Anda menentang kejahatan menggunakan kuasa ais, ilusi, dan pemulihan Water.",
        mark1: "diperlahankan",
        boon1: "menerima kurang kerosakan",
        pair: ["Chilled, kemudian Rooted: diperlahankan dahulu, kemudian ditahan.", "Resistance dan Endurance menjadikan satu pasukan sukar ditumbangkan."]
      },
      air: {
        line: "Anda membiarkan Air membimbing laluan anda, bukannya memaksakan kehendak anda ke atas dunia.",
        mark1: "menerima lebih banyak kerosakan fizikal",
        boon1: "bergerak lebih laju",
        pair: ["Musuh Charged menerima lebih banyak daripada setiap senjata, dan Firepower menambah lagi.", "Stasis mengekalkan musuh Charged lebih lama."]
      },
      life: {
        line: "Anda meraikan Life dengan melindungi segala bentuk, budaya, dan pandangannya yang pelbagai.",
        mark1: "menerima kerosakan dari semasa ke semasa",
        boon1: "nyawa pulih lebih cepat",
        pair: ["Poisoned dan Burning melemahkan musuh bersama-sama.", "Endurance memberi lebih banyak nyawa; Recovery mengisinya semula."]
      }
    }
  },

  id: {
    ui: {
      onFoes: "Pada musuh:",
      toAllies: "Kepada sekutu:",
      classes: "Kelas:",
      virtue: "Kebajikan",
      powerDrawn: "Kekuatan yang digunakan",
      leavesFoes: "Meninggalkan pada musuh",
      lendsAllies: "Memberi sekutu",
      abilities: "Kemampuan yang dapat dipelajari kelas %E mana pun",
      strongerBeside: "Lebih kuat di samping",
      classesToCome: "Kelas yang akan datang",
      notPlayable: 'Belum ada yang bisa dimainkan. <a href="../quiz/">Hadapi Ujian</a> untuk membuka kartu setiap kelas.',
      close: "Tutup",
      elementOf: "%E, elemen %V",
      show: "Tampilkan %E",
      prevElement: "Elemen sebelumnya: %E",
      nextElement: "Elemen berikutnya: %E"
    },
    roles: { Tank: "Tank", Melee: "Jarak dekat", Ranged: "Jarak jauh", Healer: "Penyembuh", Damage: "Kerusakan", Support: "Dukungan", Control: "Kontrol" },
    el: {
      light: {
        line: "Kau menyebarkan Light pelindung ke seluruh dunia, meringankan penderitaan dan kehilangan.",
        mark1: "efek buruk bertahan lebih lama",
        boon1: "semua atribut ditingkatkan",
        pair: ["Stasis membuat musuh Burning bertahan lebih lama.", "Stasis membuat musuh Chilled melambat lebih lama."]
      },
      fire: {
        line: "Kau menggunakan Fire sihir sebagai alat untuk menghukum mereka yang melakukan kejahatan.",
        mark1: "menerima kerusakan dari waktu ke waktu",
        boon1: "memberikan lebih banyak kerusakan",
        pair: ["Burning dan Poisoned melemahkan musuh bersama-sama.", "Perception membuat pukulan mengenai; Firepower membuatnya berarti."]
      },
      earth: {
        line: "Logika dan nalar membimbingmu pada penggunaan yang tepat atas kekuatan dahsyat Earth.",
        mark1: "tertahan di tempat",
        boon1: "lebih sering mengenai",
        pair: ["Chilled, lalu Rooted: diperlambat dahulu, lalu ditahan.", "Perception membuat pukulan mengenai; Firepower membuatnya berarti."]
      },
      shadow: {
        line: "Perubahan menuntut pengorbanan dan membuka kekuatan Shadow.",
        mark1: "menerima lebih banyak kerusakan sihir",
        boon1: "lebih banyak nyawa",
        pair: ["Stasis membuat musuh Unstable bertahan lebih lama.", "Endurance memberi lebih banyak nyawa; Resistance membuatnya bertahan."]
      },
      water: {
        line: "Kau menentang kejahatan dengan kekuatan es, ilusi, dan pemulihan Water.",
        mark1: "diperlambat",
        boon1: "menerima lebih sedikit kerusakan",
        pair: ["Chilled, lalu Rooted: diperlambat dahulu, lalu ditahan.", "Resistance dan Endurance membuat satu party sulit dijatuhkan."]
      },
      air: {
        line: "Kau membiarkan Air memandu jalanmu alih-alih memaksakan kehendakmu pada dunia.",
        mark1: "menerima lebih banyak kerusakan fisik",
        boon1: "bergerak lebih cepat",
        pair: ["Musuh Charged menerima lebih banyak dari setiap senjata, dan Firepower menambahinya.", "Stasis membuat musuh Charged bertahan lebih lama."]
      },
      life: {
        line: "Kau merayakan Life dengan melindungi segala bentuk, budaya, dan sudut pandangnya yang beragam.",
        mark1: "menerima kerusakan dari waktu ke waktu",
        boon1: "nyawa pulih lebih cepat",
        pair: ["Poisoned dan Burning melemahkan musuh bersama-sama.", "Endurance memberi lebih banyak nyawa; Recovery mengisinya kembali."]
      }
    }
  }
};
