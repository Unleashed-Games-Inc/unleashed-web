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
  }
};
