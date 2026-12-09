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
  fr: {
    ui: {
      trialEyebrow: "L’Épreuve des vertus",
      coverH1: "Quelle classe de Haven êtes-vous ?",
      coverNote: "C’est là que commence chaque voie. Vos réponses révèlent la vocation vers laquelle mène la vôtre.",
      begin: "Commencer l’Épreuve",
      resume: "Voir votre résultat et les classes à venir",
      modeEyebrow: "Avant de commencer",
      modeQ: "Un choix pour vous : des questions douces, ou des questions exigeantes ?",
      gentleTag: "Douces",
      gentleDesc: "Des questions courtes et simples sur la vie au village. Idéal pour les plus jeunes.",
      hardTag: "Exigeantes",
      hardDesc: "Des choix plus durs, mêlant crime, maladie et perte.",
      modeHint: "Les deux vous posent les mêmes douze questions, et mènent aux mêmes classes.",
      or: "ou",
      backQuestion: "Revenir d’une question",
      changeKind: "Changer le type de questions",
      revealEyebrow: "L’épreuve est terminée",
      calling: "Votre vocation",
      learnMore: "En savoir plus",
      tapToTurn: "Touchez pour retourner",
      drivingPhilosophy: "Philosophie directrice",
      abilities: "Capacités",
      stats: "Statistiques",
      stVirtue: "Vertu",
      stRole: "Rôle",
      stPlays: "Se joue en",
      stWeapon: "Arme",
      stPower: "Pouvoir",
      leavesFoes: "Laisse les ennemis",
      lendsAllies: "Offre aux alliés",
      yourMatch: "Votre affinité",
      match: "Affinité",
      matchWord: "d’affinité",
      returnToWall: "Revenir au mur",
      likeThis: "J’aime celle-ci",
      likedThis: "Vous aimez celle-ci",
      classesToCome: "Classes à venir",
      classesIntro: "Vingt-trois classes sont en route vers Haven, chacune issue de l’une de ses quatre. Aucune n’est encore jouable. Choisissez-en une pour retourner sa carte.",
      sevenElements: "Les sept éléments",
      magicHintPre: "Comment la magie fonctionne dans Haven. ",
      exploreElementsLink: "Explorez les sept éléments",
      lore1: "Toute magie vient d’une seule source, brisée depuis longtemps en sept éléments.",
      lore2: "Chaque élément répond à une vertu. Vivez selon la vertu et l’élément vous répond.",
      lore3: "Votre lien à la magie est un sylphe : une infime parcelle d’un élément qui gagne une personnalité à mesure que vous voyagez ensemble.",
      lore4: "Chaque classe manie un élément dans un rôle de combat, et peut mêler librement les capacités que cet élément offre.",
      lore5: "À mesure que votre personnage grandit, vous pourrez changer d’élément, un seul élément actif à la fois.",
      lore6: "Life se tient au centre, touchant tous les autres éléments.",
      virtueColon: "Vertu :",
      powerDrawsOn: "Pouvoir dont elle tire sa force",
      locked: "Verrouillé",
      lockedTitle: "Vingt-trois classes. Sept éléments.",
      lockedH1: "Terminez l’Épreuve pour déverrouiller les classes",
      backToResultArrow: "‹ Retour à votre résultat",
      backToResult: "Retour à votre résultat",
      unlockedByTrial: "Déverrouillé par votre épreuve",
      classesPageH1: "Les classes de Haven",
      signUpAlpha: "S’inscrire à l’alpha",
      shareResult: "Partager votre résultat",
      joinBody: "Jouez à l’alpha en tant que Joueur fondateur : premiers essais, mises à jour du développement et accès au Discord.",
      wishlistSteam: "Ajouter à la liste de souhaits Steam",
      classesOfHaven: "Les classes de Haven",
      resultsHint: "Dans l’ordre qui vous convient. Choisissez-en une pour voir les classes qu’elle peut devenir.",
      comingSoon: "Bientôt disponible",
      previewVideo: "Vidéo d’aperçu",
      unlockBody: "Les 23 classes en route vers Haven, avec leurs capacités, et le fonctionnement des sept éléments de la magie.",
      exploreClasses: "Explorer les classes",
      yourVirtues: "Vos vertus",
      yourClasses: "Vos classes",
      yourAnswers: "Vos réponses",
      takeAgain: "Recommencer",
      changeLast: "Changer ma dernière réponse",
      beyondClass: "Au-delà de la classe",
      whatAnswersSay: "Ce que vos réponses disent de vous",
      whatYouProtect: "Ce que vous protégez",
      protectAside: "Chaque vertu se paie d’une autre. Voici l’échange que vous avez fait.",
      whatYouChose: "Ce que vous avez choisi",
      testedAndHeld: "Mis à l’épreuve et tenu",
      whyYouAct: "Pourquoi vous agissez, et comment",
      whatToWatch: "Ce à quoi veiller",
      readTheRest: "Lire le reste de votre lecture",
      shareTitle: "Partager votre résultat",
      shareNative: "Partager…",
      copyImage: "Copier l’image",
      copyText: "Copier le texte",
      saveImage: "Enregistrer l’image",
      postX: "Publier sur X",
      facebook: "Facebook",
      close: "Fermer",
      shareTip: "Le lien affiche ce résultat en aperçu quand vous le collez dans un message.",
      copied: "Copié",
      copySelect: "Sélectionnez le texte ci-dessus pour le copier",
      imageCopied: "Image copiée",
      useSaveImage: "Utilisez Enregistrer l’image",
      yourCalling: "Votre vocation",
      youLikeThis: "Vous aimez celle-ci",
      yourElement: "Votre élément",
      fewerThan1pct: "moins de 1 %"
    },
    tpl: {
      article: n => "un " + n,
      stage: (n, total, ch, chTotal) => ch == null
        ? "Question " + n + " sur " + total
        : "Question " + n + " sur " + total + " · Épreuve " + ch + " sur " + chTotal,
      mastTitle: () => "Sept vertus. Douze choix. <em>Une seule vocation.</em>",
      everyBeginsAs: (calling, best) => "Chaque " + calling + " commence comme <strong>un " + best + "</strong>.",
      aClassToCome: paths => "Une classe à venir · voie " + paths.join(" ou "),
      kindFull: (element, role, virtue) => element + " " + role + " · " + virtue,
      kindShort: (element, role) => element + " " + role,
      beginAsLater: (paths, cls) => "Commencez comme " + paths.map(p => "un " + p).join(" ou ") + ". Un jour, vous pourrez devenir un " + cls + ".",
      fromAnswers: v => v + ", d’après vos réponses",
      fromInstincts: r => r + ", d’après vos instincts",
      notPlayableLater: (paths, cls) => "Pas encore jouable. Commencez comme " + paths.map(p => "un " + p).join(" ou ") + " et vous pourrez un jour devenir un " + cls + ".",
      toComeCount: n => n + " à venir",
      abilitiesAny: element => "Capacités que toute classe de " + element + " peut apprendre",
      classesLede: (calling, best) => "Votre vocation est " + calling + ", sur la voie du " + best + ". Voici tout le reste à savoir.",
      resultsLede: (element, calling, best, soon) => "Un porteur de " + element + ". Chaque " + calling + " commence comme un " + best + (soon ? ", la prochaine classe à rejoindre Haven." : ", une classe que vous pouvez jouer dès aujourd’hui dans Haven."),
      party: (calling, beside) => "Haven se joue à plusieurs. Le " + calling + " donne le meilleur aux côtés de " + beside + ". Envoyez l’épreuve à un ami et découvrez qui il serait.",
      beside: nouns => nouns.map(n => "un " + n).join(" et "),
      beginAs: best => "Commencez comme un " + best,
      watchVideo: name => "Voir la vidéo de " + name,
      mayRiseTo: name => "Peut devenir : " + name,
      ofCount: (won, faced) => won + " sur " + faced,
      walkPathOne: () => "Suivez bien cette voie, et vous pourrez un jour <a class='to-detail' href='#detail'><strong>en devenir un</strong></a>.",
      walkPath: (isBest, kName, topName, element) => (isBest ? "Suivez bien cette voie" : "Suivez bien la voie du " + kName) + ", et vous pourrez un jour devenir <a class='to-detail' href='#detail'><strong>un " + topName + "</strong></a>, un porteur de " + element + ".",
      protectBody: (topName, hold, lowName, gave) => "Vous tenez à <strong>" + topName + "</strong> : " + hold + ". Ce qui a cédé le plus souvent, c’est <strong>" + lowName + "</strong> : " + gave + ".",
      heldNever: (topName, f) => topName + " n’a jamais été battu : vous l’avez choisi chaque fois qu’il était en jeu, " + f + " fois sur " + f + ". Vous savez ce que vous défendez, et un cas difficile ne vous fait pas changer d’avis.",
      heldOne: (topName, w, f, loser) => topName + " l’a emporté " + w + " des " + f + " fois où il était en jeu. Seul " + loser + " vous a fait fléchir, ce qui montre que vous tenez une ligne mais qu’on peut encore vous atteindre.",
      heldMany: (topName, w, f, losers) => topName + " l’a emporté " + w + " des " + f + " fois où il était en jeu, cédant devant " + losers + ". Vous pesez chaque cas selon ses mérites plutôt que de suivre une seule règle.",
      testsAside: list => "Vos trois dernières questions ont opposé vos vertus les plus fortes. Vous avez choisi " + list + ".",
      testOver: (w, l) => w + " plutôt que " + l,
      whyBody: (topName, i1, i2) => "Vous agissez par <strong>" + topName + "</strong>, et votre premier instinct est de " + i1 + ". Quand ce n’est pas ce qu’il faut, vous choisissez de " + i2 + ".",
      fitPrimary: (calling, cv, noun1) => "C’est le " + calling + " : " + cv + ", porté par un " + noun1 + ".",
      fitSecond: (calling, noun, cv) => "Le " + calling + " est un " + noun + ", votre second instinct : votre " + cv + " a pesé plus que votre premier choix de rôle.",
      fitNeither: (calling, noun, cv) => "Le " + calling + " est un " + noun + " : votre " + cv + " a parlé plus fort que l’un ou l’autre des rôles que vous avez choisis.",
      nounJoin: nouns => nouns.join(" et "),
      bridgeNoClass: (element, noun1, cv) => "Aucune classe de " + element + " n’est un " + noun1 + ", donc votre vocation s’appuie plutôt sur <strong>" + cv + "</strong>. ",
      bridgeClose: cv => "Votre vocation s’appuie sur <strong>" + cv + "</strong>, qui a suivi de près. ",
      watchAside: topName => "Toute force a son revers. Voici où " + topName + " peut mener si rien ne la tempère.",
      listAnd: arr => arr.length < 2 ? arr.join("") : arr.slice(0, -1).join(", ") + " et " + arr[arr.length - 1],
      rarity: (callShare, total, affShare, affinity) => callShare + " des " + total + " joueurs partagent votre vocation. " + affShare + " commencent comme un " + affinity + ".",
      shareText: (calling, element, best) => "Ma vocation est le " + calling + ", un porteur de " + element + ". Chaque " + calling + " commence comme un " + best + ". Trouvez la vôtre :"
    },
    data: {
      virtue: {
        wis: { line: "Vous laissez Air guider votre chemin au lieu d’imposer votre volonté au monde.", mark1: "subit plus de dégâts physiques", boon1: "se déplace plus vite" },
        res: { line: "Vous résistez au mal grâce aux pouvoirs de glace, d’illusion et de restauration de Water.", mark1: "ralenti", boon1: "subit moins de dégâts" },
        com: { line: "Vous répandez la Light protectrice à travers le monde, apaisant la souffrance et la perte.", mark1: "les effets néfastes durent plus longtemps", boon1: "tous les attributs augmentés" },
        tol: { line: "Vous célébrez Life en protégeant toutes ses formes, cultures et perspectives variées.", mark1: "subit des dégâts dans le temps", boon1: "la santé revient plus vite" },
        sac: { line: "Le changement exige le sacrifice et libère le pouvoir de Shadow.", mark1: "subit plus de dégâts magiques", boon1: "plus de santé" },
        jus: { line: "Vous utilisez le Fire magique comme un outil pour punir ceux qui commettent des crimes.", mark1: "subit des dégâts dans le temps", boon1: "inflige plus de dégâts" },
        pra: { line: "La logique et la raison vous guident vers la juste application des forces puissantes d’Earth.", mark1: "immobilisé", boon1: "touche plus souvent" }
      },
      classLine: {
        Justicar: "Fire est un scalpel pour extirper le mal.",
        Firedancer: "Fire est une danse à mort avec le mal.",
        Wizard: "J’allume un brasier de justice qui se répand.",
        Zephyr: "Air est un maître qui me guide.",
        Enchanter: "Nous devrions nous arrêter et respirer.",
        Pathfinder: "Air est un guide vers la sagesse.",
        Tempest: "Seuls les calmes survivent à la tempête.",
        Frostweaver: "Water est le froid des profondeurs glacées.",
        Mystic: "Water est une vague de soulagement.",
        Hammer: "Earth a un cœur de pierre.",
        Monk: "Earth est un argument puissant.",
        Earthmover: "Earth, ce sont des conséquences inéluctables.",
        Keeper: "Earth assurera la protection.",
        Druid: "Life est une ménagerie de formes précieuses.",
        Scourge: "Life est un combat pour la survie.",
        Shaman: "Life trouve son équilibre dans le respect.",
        Warlock: "Shadow est un cocon.",
        Rogue: "Shadow est un manteau de secret.",
        Crusader: "Je me tiens dans le noir pour que d’autres n’aient pas à le faire.",
        Sorcerer: "Shadow est le destin de toute chose.",
        Paladin: "Light est un guide dans les ténèbres.",
        Lightbringer: "Light est un rayon d’espoir.",
        Bard: "Une chanson rend tout meilleur."
      },
      classPlays: {
        Shaman: "Contrôle de foule, avec soins légers"
      },
      currentRole: {
        Warrior: "Tank · Avant-garde",
        Mage: "Dégâts · Élémentaliste",
        Ranger: "Contrôle · Chasseur",
        Healer: "Protecteur · Soutien"
      },
      dilemmas: [
        { name: "Tribut", q: "Le noble local exige de votre village un tribut en nourriture.", a: ["Encouragez vos concitoyens à résister à cette oppression.", "Conseillez-leur d’accepter la loi et de verser le tribut au noble."] },
        { name: "Soigner un voleur", q: "Un homme vient à votre porte demander des soins, que vous lui prodiguez. Un soldat arrive au village pour l’arrêter pour vol.", a: ["Laissez le soldat arrêter l’homme.", "Offrez-lui refuge et soins."] },
        { name: "Fugitif", q: "Un fugitif cherche votre aide pour échapper aux autorités, mais il est recherché pour avoir répandu d’étranges idées blasphématoires. Des soldats viennent fouiller votre maison pour le trouver.", a: ["Laissez-les le trouver.", "Aidez-le à se cacher dans votre grange."] },
        { name: "Poste de garde", q: "Vous êtes en désaccord avec beaucoup des lois de la cité, mais vous êtes sans emploi et on vous propose un poste de garde municipal.", a: ["Acceptez le poste.", "Refusez."] },
        { name: "Meurtrier gracié", q: "Vous traquez un homme accusé d’un meurtre dans votre village et le retrouvez dans la capitale, mais il a été gracié pour ses crimes.", a: ["Laissez-le libre.", "Rendez justice vous-même."] },
        { name: "Lois absurdes", q: "Les lois de la cité semblent souvent capricieuses et irrationnelles. Vous êtes avocat.", a: ["Mettez vos talents à les accepter et les faire appliquer.", "Mettez vos talents à plaider contre elles."] },
        { name: "Noble malade", q: "Un noble local qui exigeait un tribut excessif de votre village est tombé malade. On vous demande d’user de vos talents pour le soigner.", a: ["Laissez-le mourir.", "Soignez-le."] },
        { name: "Le discours du conquérant", q: "Les terres de votre nation ont été conquises. L’un de leurs chefs est venu dans votre village parler de leurs nouvelles idées.", a: ["Allez l’écouter.", "Encouragez vos proches à ne pas y assister avec vous."] },
        { name: "Le vignoble", q: "Le fils d’un noble local adore faire courir son cheval, mais une course a mal tourné et des chevaux affolés ont galopé à travers vos vignes, détruisant la récolte de l’année. Il s’excuse abondamment, mais ne paie pas les dégâts.", a: ["Pardonnez au jeune homme.", "Prenez les armes avec ceux qui se révoltent contre le noble."] },
        { name: "Voleurs rebelles", q: "Vous poursuivez des voleurs qui ont dérobé des biens dans le domaine d’un noble. Vous les suivez jusqu’à un campement et découvrez que ce sont des rebelles résistant à l’oppression du noble.", a: ["Arrêtez les voleurs et traduisez-les en justice.", "Laissez-les poursuivre leurs activités."] },
        { name: "L’insulte", q: "Le noble local vous insulte publiquement sans raison.", a: ["Répondez à l’insulte et nourrissez la résistance à son autorité.", "Restez calme et laissez passer l’insulte."] },
        { name: "L’enfant de la tribu", q: "Une tribu locale croit que vos soins sont une magie maléfique qui damnera leurs âmes. Vous croisez un enfant de la tribu malade et mourant, que vous pourriez pourtant guérir.", a: ["Respectez leurs croyances et laissez l’enfant mourir.", "Guérissez l’enfant."] },
        { name: "Le vieux chien", q: "Votre chienne bien-aimée est vieille et malade.", a: ["N’épargnez aucune dépense pour soulager ses souffrances et prolonger sa vie.", "Acceptez doucement sa mort comme une part nécessaire de la vie."] },
        { name: "Le voleur d’alchimiste", q: "Un jeune homme a dévalisé un alchimiste et volé des remèdes magiques. Vous le suivez jusqu’à sa maison, où il s’apprête à les administrer à sa mère mourante.", a: ["Arrêtez-le et traduisez-le en justice.", "Laissez-le administrer le remède, devenant complice de son crime."] },
        { name: "Le remède", q: "Un homme malade vient à vous, ayant besoin d’un médicament vital, mais il lui faut une forte dose et vos réserves sont limitées.", a: ["Utilisez tout ce que vous avez pour lui sauver la vie.", "Refusez, et gardez le médicament pour sauver peut-être plus de vies plus tard."] },
        { name: "L’orateur de l’école", q: "Vous dirigez une école. Les directeurs veulent que vous invitiez un orateur dont vous désapprouvez les idées. Ils menacent de vous renvoyer si vous refusez.", a: ["Autorisez l’orateur.", "Démissionnez."] },
        { name: "L’hérétique dans la grange", q: "Vous avez capturé un hérétique fugitif caché dans votre grange.", a: ["Livrez-le aux autorités pour qu’il soit puni.", "Laissez-le continuer à se cacher."] },
        { name: "L’orateur étranger", q: "Vous êtes le chef d’un village. Un étranger veut venir parler de sa culture à votre village. L’inviter fâchera les villageois, et vous pensez que la plupart refuseront d’assister à son discours.", a: ["Invitez-le.", "Laissez passer l’occasion."] },
        { name: "Le meurtrier de votre père", q: "Vous avez consacré votre vie à traquer l’homme qui a assassiné votre père et vous êtes juré de le voir exécuté. Quand vous le retrouvez, vous découvrez qu’il s’est amendé et soutient par son travail une communauté de réfugiés.", a: ["Arrêtez-le et traduisez-le en justice.", "Renoncez au but de votre vie, venger votre père."] },
        { name: "Le taureau des funérailles", q: "Votre parent bien-aimé est récemment décédé. Avant sa mort, il vous avait demandé en privé d’abattre un taureau pour le festin de ses funérailles. Pourtant, votre famille et vos amis sont tous végétariens et personne ne mangera ce plat.", a: ["Honorez le sacrifice demandé.", "Épargnez le taureau et préparez un autre repas."] },
        { name: "Le procès de l’herboriste", q: "Vous êtes juge lors d’un procès. Une herboriste est accusée de vol et de destruction de biens pour avoir incendié l’entrepôt de grain d’un noble. Elle affirme que le grain était contaminé et aurait rendu malades ceux qui l’auraient mangé, mais personne n’a voulu écouter son avertissement.", a: ["Punissez la femme pour ses crimes.", "Libérez-la."] }
      ],
      gentle: [
        { name: "Le festin de la cheffe", q: "La cheffe du village dit que chaque famille doit lui donner un peu de sa nourriture pour un grand festin.", a: ["Demande aux autres familles de dire non avec toi.", "Donne ta nourriture. C’est la règle."] },
        { name: "Le genou blessé", q: "Un garçon a pris une pomme sans payer. Puis il est tombé et s’est blessé au genou. Tu lui mets un pansement quand un garde vient l’emmener.", a: ["Laisse le garde l’emmener tout de suite.", "Dis au garde d’attendre que son genou aille mieux."] },
        { name: "La conteuse", q: "Une femme a raconté des histoires interdites par les règles du village. Les gardes la cherchent. Elle demande à se cacher dans ta grange.", a: ["Dis aux gardes où elle est.", "Cache-la. Ses histoires ne font de mal à personne."] },
        { name: "Le manteau chaud", q: "Tu trouves certaines règles du village idiotes. Le village te propose un travail : faire respecter les règles. Tu aurais un manteau chaud et un bon dîner chaque soir.", a: ["Accepte le travail.", "Dis non, et passe-toi du manteau et du dîner."] },
        { name: "Le cerf-volant cassé", q: "Un garçon a cassé ton cerf-volant exprès. Le chef du village lui a parlé et dit que c’est fini maintenant.", a: ["Écoute le chef et laisse tomber.", "Va faire réparer ton cerf-volant par le garçon."] },
        { name: "Les vieilles règles étranges", q: "Ton village a de vieilles règles étranges, comme ne pas siffler le jour du marché. Tu es le nouvel aide du chef.", a: ["Aide tout le monde à respecter les règles.", "Demande à changer les règles qui n’ont aucun sens."] },
        { name: "Le pied de la brute", q: "Une brute prend les goûters des autres enfants. Aujourd’hui, il s’est blessé au pied loin de chez lui. Il te demande de l’aide.", a: ["Pars. Il peut rentrer tout seul.", "Aide-le à rentrer chez lui."] },
        { name: "La nouvelle famille", q: "Une nouvelle famille dirige le village maintenant. Elle a changé beaucoup de choses. Elle demande à tout le monde de venir écouter ses idées.", a: ["Va écouter.", "Reste à la maison, et demande à tes amis d’y rester aussi."] },
        { name: "Le jardin abîmé", q: "Le fils du chef a traversé ton jardin avec son poney et l’a abîmé. Il dit pardon, mais ne t’aide pas à le réparer.", a: ["Pardonne-lui et répare le jardin toi-même.", "Rejoins les voisins qui sont fâchés contre la famille du chef."] },
        { name: "Les tartes disparues", q: "Quelqu’un n’arrête pas de prendre des tartes à la fenêtre de la cheffe. Tu découvres que ce sont des enfants. Ils disent que la cheffe a pris de la farine à leurs familles, et que ce n’était pas juste.", a: ["Emmène les enfants chez la cheffe.", "Laisse-les garder les tartes."] },
        { name: "Les moqueries", q: "La cheffe du village se moque de toi devant tout le monde. Tu n’as rien fait de mal.", a: ["Élève la voix, et demande aux autres de lui tenir tête aussi.", "Reste calme et ne dis rien."] },
        { name: "Le sirop pour la toux", q: "Une famille venue de loin pense que les médicaments portent malheur. Leur petite fille a une vilaine toux. Tu as un médicament qui l’aiderait.", a: ["Fais ce que sa famille veut. Garde le médicament.", "Donne-lui le médicament quand même."] },
        { name: "Le vieux poney", q: "Ton poney est trop vieux pour tirer la charrette. S’occuper d’elle te coûte tout ton argent. Une ferme paisible, au loin, dit qu’elle peut y vivre.", a: ["Garde-la avec toi, même si cela te coûte tout.", "Laisse-la partir à la ferme, même si elle te manquera."] },
        { name: "Les gâteaux au miel", q: "Un garçon a pris des gâteaux au boulanger sans payer. Il va les donner à sa petite sœur affamée.", a: ["Fais-lui rapporter les gâteaux au boulanger.", "Laisse sa sœur les manger."] },
        { name: "Les derniers pansements", q: "Un garçon a une grande coupure au bras. Pour l’aider, tu dois utiliser tous tes pansements. Demain, c’est la fête du village, et beaucoup d’enfants s’y blessent.", a: ["Utilise tous les pansements sur lui.", "Garde-les pour les enfants de demain."] },
        { name: "L’heure du conte", q: "Tu animes l’heure du conte au village. Les chefs te disent d’inviter une conteuse. Tu n’aimes vraiment pas ses histoires. Si tu dis non, tu ne pourras plus animer l’heure du conte.", a: ["Invite-la.", "Dis non, et arrête d’animer l’heure du conte."] },
        { name: "Le carré de baies", q: "Un garçon d’un autre village cueille des baies dans ton jardin. Dans son village, tout le monde peut cueillir n’importe quelles baies.", a: ["Emmène-le chez le chef du village.", "Laisse-le partir. Son village a d’autres règles."] },
        { name: "Le nouveau jeu", q: "Tu es responsable des jeux du village. Une fille venue de loin veut apprendre à tout le monde un jeu de chez elle. La plupart des enfants disent qu’ils n’y joueront pas.", a: ["Demande-lui de l’apprendre à tout le monde.", "Joue aux jeux que tout le monde aime déjà."] },
        { name: "La meilleure chèvre", q: "Il y a longtemps, un garçon a volé la meilleure chèvre de ton papa. Tu l’as cherché pendant des années. Aujourd’hui, tu l’as retrouvé. Maintenant, il donne à manger aux gens affamés.", a: ["Il doit quand même payer pour la chèvre.", "Pardonne-lui et rentre chez toi."] },
        { name: "La tarte de grand-mère", q: "Ta grand-mère est partie vivre loin. Avant de partir, elle t’a demandé de préparer sa tarte au poisson pour la fête du village. Personne au village n’aime le poisson.", a: ["Prépare la tarte au poisson, parce qu’elle l’a demandé.", "Prépare quelque chose que tout le monde mangera."] },
        { name: "La charrette de pain", q: "Une fille a renversé la charrette du boulanger, et tout le pain est tombé. Elle dit que le pain était avarié, et que personne ne voulait l’écouter. Tu dois décider ce qui se passe.", a: ["Elle doit payer pour le pain.", "Laisse-la partir. Elle a empêché les gens de tomber malades."] }
      ],
      roleQs: [
        {
          q: "Une tempête surprend votre caravane sur une route de montagne, la nuit. Que faites-vous en premier ?",
          a: { Tank: "Marcher en tête et prendre le vent pour les autres.", Melee: "Courir devant et dégager les arbres tombés de la route.", Ranged: "Grimper sur la crête et annoncer ce qui se trouve devant.", Healer: "Rester à l’arrière et garder les épuisés sur leurs jambes." },
          g: {
            q: "Toi et tes amis marchez sur une route de montagne, la nuit. Une grosse tempête éclate. Que fais-tu en premier ?",
            a: { Tank: "Marcher devant et bloquer le vent pour les autres.", Melee: "Courir devant et pousser les arbres tombés hors de la route.", Ranged: "Grimper en haut et crier ce que tu vois devant.", Healer: "Aller à l’arrière et aider les fatigués à continuer de marcher." }
          }
        },
        {
          q: "La tempête passe, mais quelque chose suit la caravane dans le noir. Ce que vous avez fait pendant la tempête ne servira à rien ici. Que faites-vous ?",
          a: { Tank: "Vous placer entre la caravane et ce qui rôde dehors.", Melee: "Aller à sa rencontre avant qu’il n’atteigne les autres.", Ranged: "Trouver un point haut et veiller sur tout le monde.", Healer: "Rassembler les effrayés et les garder calmes et ensemble." },
          g: {
            q: "La tempête s’arrête. Mais quelque chose te suit dans le noir. Cette fois, tu dois faire quelque chose de différent. Que fais-tu ?",
            a: { Tank: "Te placer entre tes amis et la chose dans le noir.", Melee: "Aller l’affronter avant qu’elle ne s’approche.", Ranged: "Grimper en haut et veiller sur tout le monde.", Healer: "Rassembler les effrayés et les garder calmes." }
          }
        }
      ],
      said: [
        ["Quand le noble a exigé un tribut, vous avez poussé le village à résister.", "Quand le noble a exigé un tribut, vous avez conseillé au village de respecter la loi et de payer."],
        ["Quand un soldat est venu chercher l’homme que vous aviez soigné, vous avez laissé faire l’arrestation.", "Quand un soldat est venu chercher l’homme que vous aviez soigné, vous lui avez donné refuge."],
        ["Quand des soldats ont fouillé votre maison à la recherche d’un homme recherché pour ses idées, vous les avez laissés le trouver.", "Quand des soldats ont fouillé votre maison à la recherche d’un homme recherché pour ses idées, vous l’avez caché dans votre grange."],
        ["On vous a proposé de faire appliquer des lois que vous désapprouvez, et vous avez pris le poste.", "On vous a proposé de faire appliquer des lois que vous désapprouvez, et vous avez refusé, bien que vous ayez eu besoin de ce travail."],
        ["Quand l’homme que vous traquiez a été gracié, vous l’avez laissé libre.", "Quand l’homme que vous traquiez a été gracié, vous avez rendu justice vous-même."],
        ["Avocat sous des lois qui avaient peu de sens, vous avez choisi de les faire respecter.", "Avocat sous des lois qui avaient peu de sens, vous avez choisi de plaider contre elles."],
        ["Quand le noble qui avait saigné votre village est tombé malade, vous avez refusé de le soigner.", "Quand le noble qui avait saigné votre village est tombé malade, vous l’avez soigné."],
        ["Quand un conquérant est venu parler d’idées nouvelles, vous êtes allé l’écouter.", "Quand un conquérant est venu parler d’idées nouvelles, vous êtes resté à l’écart et avez incité les autres à faire de même."],
        ["Quand le fils d’un noble a ravagé votre récolte sans rien payer, vous lui avez pardonné.", "Quand le fils d’un noble a ravagé votre récolte sans rien payer, vous avez rejoint ceux qui se soulevaient contre sa famille."],
        ["Quand les voleurs que vous traquiez se sont révélés être des rebelles contre un noble cruel, vous les avez arrêtés quand même.", "Quand les voleurs que vous traquiez se sont révélés être des rebelles contre un noble cruel, vous les avez laissés continuer."],
        ["Insulté en public par un noble, vous avez répliqué et attisé la résistance à son autorité.", "Insulté en public par un noble, vous êtes resté calme et avez laissé passer."],
        ["Quand les croyances d’une tribu interdisaient vos soins, vous les avez respectées, même pour un enfant mourant.", "Quand les croyances d’une tribu interdisaient vos soins, vous avez tout de même guéri l’enfant mourant."],
        ["Quand votre vieille chienne est tombée malade, vous n’avez rien épargné pour la soulager et la garder près de vous.", "Quand votre vieille chienne est tombée malade, vous avez accepté que son heure était venue."],
        ["Quand vous avez surpris un jeune homme avec des remèdes volés pour sa mère mourante, vous l’avez arrêté.", "Quand vous avez surpris un jeune homme avec des remèdes volés pour sa mère mourante, vous l’avez laissé les lui donner."],
        ["Avec peu de remède restant, vous avez tout utilisé pour sauver l’homme devant vous.", "Avec peu de remède restant, vous l’avez gardé pour les nombreux qui pourraient en avoir besoin plus tard."],
        ["Prié d’accueillir un orateur que vous désapprouviez, vous l’avez laissé parler.", "Prié d’accueillir un orateur que vous désapprouviez, vous avez démissionné plutôt que de céder."],
        ["Quand vous avez surpris un hérétique fugitif dans votre grange, vous l’avez dénoncé.", "Quand vous avez surpris un hérétique fugitif dans votre grange, vous l’avez laissé caché."],
        ["Quand un étranger a demandé à parler à un village qui n’en voulait pas, vous l’avez invité.", "Quand un étranger a demandé à parler à un village qui n’en voulait pas, vous avez laissé passer l’occasion."],
        ["Quand vous avez retrouvé le meurtrier de votre père devenu un autre homme, vous l’avez tout de même traduit en justice.", "Quand vous avez retrouvé le meurtrier de votre père devenu un autre homme, vous avez renoncé à la quête de votre vie."],
        ["Quand le dernier souhait de votre parent fut un festin que personne ne mangerait, vous l’avez honoré.", "Quand le dernier souhait de votre parent fut un festin que personne ne mangerait, vous avez épargné le taureau et servi autre chose."],
        ["Jugeant une herboriste qui avait brûlé un entrepôt de grain avarié, vous l’avez punie pour le crime.", "Jugeant une herboriste qui avait brûlé un entrepôt de grain avarié, vous l’avez libérée."]
      ],
      saidGentle: [
        ["La cheffe voulait de la nourriture de chaque famille. Tu as demandé aux familles de dire non.", "La cheffe voulait de la nourriture de chaque famille. Tu as donné la tienne, parce que c’était la règle."],
        ["Un garde est venu chercher le garçon au genou blessé. Tu l’as laissé l’emmener.", "Un garde est venu chercher le garçon au genou blessé. Tu as fait attendre le garde jusqu’à ce qu’il aille mieux."],
        ["Une conteuse a demandé à se cacher dans ta grange. Tu as dit aux gardes où elle était.", "Une conteuse a demandé à se cacher dans ta grange. Tu l’as cachée."],
        ["On t’a proposé un manteau chaud pour faire respecter des règles idiotes. Tu as pris le travail.", "On t’a proposé un manteau chaud pour faire respecter des règles idiotes. Tu as dit non."],
        ["Un garçon a cassé ton cerf-volant, et le chef a dit que c’était fini. Tu as laissé tomber.", "Un garçon a cassé ton cerf-volant, et le chef a dit que c’était fini. Tu es allé le faire réparer par lui."],
        ["Ton village avait de vieilles règles étranges. Tu as aidé tout le monde à les respecter.", "Ton village avait de vieilles règles étranges. Tu as demandé à changer celles qui n’avaient aucun sens."],
        ["La brute s’est blessée au pied et a demandé de l’aide. Tu es parti.", "La brute s’est blessée au pied et a demandé de l’aide. Tu l’as aidée à rentrer."],
        ["La nouvelle famille a demandé à tout le monde d’écouter ses idées. Tu es allé écouter.", "La nouvelle famille a demandé à tout le monde d’écouter ses idées. Tu es resté chez toi, et tu as demandé à tes amis d’y rester aussi."],
        ["Le fils du chef a abîmé ton jardin. Tu lui as pardonné et tu l’as réparé toi-même.", "Le fils du chef a abîmé ton jardin. Tu as rejoint les voisins qui étaient fâchés."],
        ["Des enfants prenaient les tartes de la cheffe parce qu’elle n’avait pas été juste. Tu les as emmenés chez la cheffe.", "Des enfants prenaient les tartes de la cheffe parce qu’elle n’avait pas été juste. Tu les as laissés garder les tartes."],
        ["La cheffe s’est moquée de toi devant tout le monde. Tu as élevé la voix.", "La cheffe s’est moquée de toi devant tout le monde. Tu es resté calme et tu n’as rien dit."],
        ["Une famille ne voulait pas de médicament pour leur petite fille. Tu as fait ce qu’elle voulait.", "Une famille ne voulait pas de médicament pour leur petite fille. Tu le lui as donné quand même."],
        ["Ton poney est devenu trop vieux pour travailler. Tu l’as gardée avec toi.", "Ton poney est devenu trop vieux pour travailler. Tu l’as laissée partir dans une ferme paisible."],
        ["Un garçon a pris des gâteaux pour sa sœur affamée. Tu les lui as fait rapporter.", "Un garçon a pris des gâteaux pour sa sœur affamée. Tu as laissé sa sœur les manger."],
        ["Un garçon avait une grande coupure. Tu as utilisé tous tes pansements sur lui.", "Un garçon avait une grande coupure. Tu as gardé tes pansements pour les enfants de la fête."],
        ["On t’a dit d’inviter une conteuse que tu n’aimais pas. Tu l’as invitée.", "On t’a dit d’inviter une conteuse que tu n’aimais pas. Tu as dit non, et tu as arrêté d’animer l’heure du conte."],
        ["Un garçon d’un autre village a cueilli tes baies. Tu l’as emmené chez le chef.", "Un garçon d’un autre village a cueilli tes baies. Tu l’as laissé partir."],
        ["Une fille voulait apprendre un nouveau jeu. Tu lui as demandé de l’apprendre à tout le monde.", "Une fille voulait apprendre un nouveau jeu. Tu as joué aux jeux que tout le monde aimait déjà."],
        ["Tu as retrouvé le garçon qui avait volé la chèvre de ton papa. Tu as dit qu’il devait quand même payer.", "Tu as retrouvé le garçon qui avait volé la chèvre de ton papa. Tu lui as pardonné."],
        ["Ta grand-mère a demandé une tarte au poisson que personne n’aime. Tu l’as préparée, parce qu’elle l’avait demandé.", "Ta grand-mère a demandé une tarte au poisson que personne n’aime. Tu as préparé quelque chose que tout le monde mangerait."],
        ["Une fille a renversé une charrette de pain avarié. Tu as dit qu’elle devait payer.", "Une fille a renversé une charrette de pain avarié. Tu l’as laissée partir."]
      ],
      pattern: {
        wis: "Vous cherchez la voie qui préserve la paix, et vous faites confiance à la loi pour porter la plupart des gens la plupart du temps.",
        res: "Vous vous tenez aux côtés de ceux sur qui l’on s’appuie, et vous n’attendez pas la permission.",
        com: "Vous prenez le parti de la personne devant vous plutôt que de la règle derrière elle.",
        tol: "Vous défendez le droit d’autrui à être différent, même quand vous n’êtes pas d’accord.",
        sac: "Vous mesurez ce qu’un choix va vous coûter, et vous le payez quand même.",
        jus: "Vous tenez les gens responsables de leurs actes, quelles que soient leurs raisons.",
        pra: "Vous vous demandez ce qui fera le plus de bien, et vous le choisissez plutôt que le geste."
      },
      hold: {
        wis: "vous croyez qu’un ordre, même imparfait, soutient plus de gens qu’il n’en laisse tomber",
        res: "vous refusez de plier devant un pouvoir qui ne l’a pas mérité",
        com: "vous ne pouvez pas passer devant quelqu’un qui souffre",
        tol: "vous faites de la place aux personnes et aux idées qui ne sont pas les vôtres",
        sac: "vous êtes prêt à en porter le coût vous-même pour qu’un avenir meilleur puisse suivre",
        jus: "vous croyez qu’un tort doit trouver réponse, quel qu’en soit l’auteur",
        pra: "vous voulez la réponse qui marche vraiment, pour le plus grand nombre et pas seulement pour un seul"
      },
      gave: {
        wis: "vous étiez prêt à sortir de la loi quand elle se dressait sur votre chemin",
        res: "vous préfériez préserver la paix plutôt que d’engager le combat",
        com: "vous saviez retenir la clémence quand quelque chose de plus grand était en jeu",
        tol: "vous ne laissiez pas une croyance tranquille quand vous pensiez qu’elle faisait du mal",
        sac: "vous gardiez ce qui comptait pour vous au lieu d’y renoncer",
        jus: "vous pouviez laisser un tort impuni",
        pra: "vous choisissiez le principe plutôt que la réponse pratique"
      },
      watch: {
        wis: "Faire confiance à l’ordre établi peut virer à la certitude de déjà tout savoir. Continuez à demander qui la règle laisse de côté.",
        res: "Refuser n’est pas agir. Veillez à ce que vous opposer aux choses ne devienne pas une raison de rester immobile.",
        com: "Apaiser chaque douleur peut tout laisser exactement en l’état. Parfois, la chose bienveillante est de laisser advenir un changement difficile.",
        tol: "Faire de la place à tout peut laisser un vrai mal s’enraciner et se répandre. Certaines choses ne devraient pas pousser librement.",
        sac: "Renoncer aux choses peut venir de la peur autant que de l’amour. Demandez-vous si le prix que vous payez achète quoi que ce soit.",
        jus: "Un tort réparé dans la colère en crée un second. Laissez le jugement refroidir avant d’agir.",
        pra: "Peser froidement chaque cas peut glisser vers l’indifférence à ses conséquences. Gardez les gens derrière les chiffres."
      },
      instinct: {
        Tank: "vous placer en première ligne et encaisser le coup destiné à un autre",
        Melee: "combler la distance et régler le problème de vos mains",
        Ranged: "prendre du recul, lire tout le terrain et agir de là où vous voyez",
        Healer: "rester auprès de ceux qui peinent et les faire tenir"
      },
      roleNoun: {
        Tank: "tank",
        Melee: "combattant de mêlée",
        Ranged: "lanceur à distance",
        Healer: "soigneur"
      },
      roleLabel: {
        Tank: "Tank",
        Melee: "Mêlée",
        Ranged: "Distance",
        Healer: "Soigneur"
      }
    }
  }
};
