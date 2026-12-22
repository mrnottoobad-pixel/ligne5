// All French content for Ligne 5. Passages, audio scripts and figures are original practice material.
// Questions: [question, correct answer, wrong, wrong, wrong, explanation]. The app shuffles the answers.

// Verbs: infinitive: [English, six present forms, past participle, auxiliary (a/e), future stem, irregular subjunctive?]
const VERBS = {
  "être": ["to be", "suis es est sommes êtes sont", "été", "a", "ser", "sois sois soit soyons soyez soient"],
  "avoir": ["to have", "ai as a avons avez ont", "eu", "a", "aur", "aie aies ait ayons ayez aient"],
  "aller": ["to go", "vais vas va allons allez vont", "allé", "e", "ir", "aille ailles aille allions alliez aillent"],
  "faire": ["to do, to make", "fais fais fait faisons faites font", "fait", "a", "fer", "fasse fasses fasse fassions fassiez fassent"],
  "pouvoir": ["to be able to", "peux peux peut pouvons pouvez peuvent", "pu", "a", "pourr", "puisse puisses puisse puissions puissiez puissent"],
  "vouloir": ["to want", "veux veux veut voulons voulez veulent", "voulu", "a", "voudr", "veuille veuilles veuille voulions vouliez veuillent"],
  "savoir": ["to know (a fact)", "sais sais sait savons savez savent", "su", "a", "saur", "sache saches sache sachions sachiez sachent"],
  "devoir": ["to have to", "dois dois doit devons devez doivent", "dû", "a", "devr"],
  "venir": ["to come", "viens viens vient venons venez viennent", "venu", "e", "viendr"],
  "tenir": ["to hold", "tiens tiens tient tenons tenez tiennent", "tenu", "a", "tiendr"],
  "prendre": ["to take", "prends prends prend prenons prenez prennent", "pris", "a", "prendr"],
  "mettre": ["to put", "mets mets met mettons mettez mettent", "mis", "a", "mettr"],
  "dire": ["to say", "dis dis dit disons dites disent", "dit", "a", "dir"],
  "voir": ["to see", "vois vois voit voyons voyez voient", "vu", "a", "verr"],
  "croire": ["to believe", "crois crois croit croyons croyez croient", "cru", "a", "croir"],
  "boire": ["to drink", "bois bois boit buvons buvez boivent", "bu", "a", "boir"],
  "lire": ["to read", "lis lis lit lisons lisez lisent", "lu", "a", "lir"],
  "écrire": ["to write", "écris écris écrit écrivons écrivez écrivent", "écrit", "a", "écrir"],
  "connaître": ["to know (a person, a place)", "connais connais connaît connaissons connaissez connaissent", "connu", "a", "connaîtr"],
  "vivre": ["to live", "vis vis vit vivons vivez vivent", "vécu", "a", "vivr"],
  "suivre": ["to follow", "suis suis suit suivons suivez suivent", "suivi", "a", "suivr"],
  "recevoir": ["to receive", "reçois reçois reçoit recevons recevez reçoivent", "reçu", "a", "recevr"],
  "courir": ["to run", "cours cours court courons courez courent", "couru", "a", "courr"],
  "ouvrir": ["to open", "ouvre ouvres ouvre ouvrons ouvrez ouvrent", "ouvert", "a", "ouvrir"],
  "partir": ["to leave", "pars pars part partons partez partent", "parti", "e", "partir"],
  "mourir": ["to die", "meurs meurs meurt mourons mourez meurent", "mort", "e", "mourr"],
  "conduire": ["to drive", "conduis conduis conduit conduisons conduisez conduisent", "conduit", "a", "conduir"],
  "craindre": ["to fear", "crains crains craint craignons craignez craignent", "craint", "a", "craindr"],
  "parler": ["to speak", "parle parles parle parlons parlez parlent", "parlé", "a", "parler"],
  "finir": ["to finish", "finis finis finit finissons finissez finissent", "fini", "a", "finir"],
  "choisir": ["to choose", "choisis choisis choisit choisissons choisissez choisissent", "choisi", "a", "choisir"],
  "attendre": ["to wait for", "attends attends attend attendons attendez attendent", "attendu", "a", "attendr"],
  "manger": ["to eat", "mange manges mange mangeons mangez mangent", "mangé", "a", "manger"],
  "commencer": ["to begin", "commence commences commence commençons commencez commencent", "commencé", "a", "commencer"],
  "acheter": ["to buy", "achète achètes achète achetons achetez achètent", "acheté", "a", "achèter"],
  "appeler": ["to call", "appelle appelles appelle appelons appelez appellent", "appelé", "a", "appeller"],
  "se lever": ["to get up", "lève lèves lève levons levez lèvent", "levé", "e", "lèver"],
  "se souvenir": ["to remember", "souviens souviens souvient souvenons souvenez souviennent", "souvenu", "e", "souviendr"]
};

const TENSES = {
  pres: ["Présent", "What happens now, habits, general truths.", "Memorize the irregulars. Regular endings: -er: e, es, e, ons, ez, ent. -ir: is, is, it, issons, issez, issent. -re: s, s, –, ons, ez, ent.", "Je vis à Lyon depuis deux ans."],
  pc: ["Passé composé", "A completed event in the past.", "Present of avoir or être + past participle. With être (movement verbs and all reflexives) the participle usually agrees with the subject.", "Elle est partie à midi."],
  imp: ["Imparfait", "Description, habit or ongoing action in the past.", "Take the nous form of the present, drop -ons, add ais, ais, ait, ions, iez, aient. Only être is irregular (ét-).", "Quand j'étais petit, je lisais beaucoup."],
  pqp: ["Plus-que-parfait", "What had already happened before another past event.", "Imparfait of avoir or être + past participle.", "Le train était déjà parti quand nous sommes arrivés."],
  fut: ["Futur simple", "What will happen. Also after quand and dès que when you mean the future.", "Future stem (usually the infinitive, without the final -e of -re verbs) + ai, as, a, ons, ez, ont.", "Quand tu viendras, nous mangerons ensemble."],
  cond: ["Conditionnel présent", "What would happen, polite requests, advice.", "Future stem + imparfait endings: ais, ais, ait, ions, iez, aient.", "À ta place, je prendrais le métro."],
  cp: ["Conditionnel passé", "What would have happened, regrets.", "Conditionnel of avoir or être + past participle.", "Si j'avais su, je serais venu plus tôt."],
  sub: ["Subjonctif présent", "After will, emotion, doubt, necessity, and bien que, pour que, avant que.", "Take the ils form of the present, drop -ent, add e, es, e, ent. For nous and vous, use the imparfait form.", "Il faut que nous fassions un effort."]
};

const GRAMMAR = [
  ["Si j'avais plus de temps, je ___ le piano.", "apprendrais", "apprendrai", "apprenais", "apprenne", "Si + imparfait, then the conditionnel présent."],
  ["Si tu ___ ce soir, nous irons au concert.", "viens", "viendras", "viendrais", "viennes", "Si + présent, then the futur. Never put the future right after si."],
  ["Si elle avait étudié, elle ___ son examen.", "aurait réussi", "réussirait", "avait réussi", "aura réussi", "Si + plus-que-parfait, then the conditionnel passé."],
  ["Bien qu'il ___ froid, ils jouent dehors.", "fasse", "fait", "fera", "ferait", "Bien que always takes the subjunctive."],
  ["J'espère que vous ___ un bon voyage.", "ferez", "fassiez", "feriez", "faire", "Espérer que takes the indicative, unlike vouloir que."],
  ["Je suis contente que tu ___ là.", "sois", "es", "seras", "étais", "Emotion + que takes the subjunctive."],
  ["Je ne pense pas que ce ___ une bonne idée.", "soit", "est", "sera", "étant", "Penser que in the negative expresses doubt, so use the subjunctive."],
  ["Dès que nous ___, nous t'appellerons.", "arriverons", "arrivons", "arriverions", "arrivions", "After dès que or quand with a future meaning, French uses the futur in both parts."],
  ["Voici le livre ___ je t'ai parlé.", "dont", "que", "qui", "où", "Parler de quelque chose: dont replaces de + noun."],
  ["C'est la chanson ___ me rend heureux.", "qui", "que", "dont", "laquelle", "Qui is the subject of rend."],
  ["La ville ___ je suis né est au bord de la mer.", "où", "que", "dont", "qui", "Où is used for places, and also for moments in time."],
  ["___ m'inquiète, c'est le climat.", "Ce qui", "Ce que", "Ce dont", "Quoi", "Ce qui is the subject of m'inquiète."],
  ["Tu vas à la bibliothèque ? Oui, j'___ vais.", "y", "en", "la", "lui", "Y replaces à + place."],
  ["Tu as des frères ? Oui, j'___ ai deux.", "en", "y", "les", "leur", "En replaces des + noun and stays with a number."],
  ["J'ai téléphoné à mes parents : je ___ ai téléphoné hier.", "leur", "les", "lui", "eux", "Téléphoner à takes an indirect object. Plural: leur."],
  ["Les lettres ? Je les ai ___ ce matin.", "écrites", "écrit", "écrits", "écrite", "With avoir, the participle agrees with a direct object placed before the verb: les = lettres, feminine plural."],
  ["Elles se sont ___ tôt.", "levées", "levé", "levés", "lever", "Here the reflexive participle agrees with elles."],
  ["Il a réussi ___ travaillant chaque jour.", "en", "par", "pour", "à", "En + present participle says how or while something is done."],
  ["Après ___ mangé, ils sont sortis.", "avoir", "être", "ayant", "avaient", "Après + past infinitive: avoir or être + participle."],
  ["Cette solution est ___ que l'autre.", "meilleure", "mieux", "plus bonne", "plus bien", "Meilleur is an adjective and agrees. Mieux goes with a verb."],
  ["Elle chante ___ que moi.", "mieux", "meilleure", "plus bien", "meilleur", "Mieux is the comparative of the adverb bien."],
  ["Je n'ai pas ___ argent sur moi.", "d'", "de l'", "l'", "un", "After a negative, du, de la, de l' and des become de or d'."],
  ["Il habite ici ___ cinq ans et il y est toujours.", "depuis", "pendant", "pour", "il y a", "Depuis + present: it started in the past and is still going on."],
  ["Nous avons vécu au Sénégal ___ trois ans, puis nous sommes rentrés.", "pendant", "depuis", "dans", "dès", "Pendant is for a completed length of time."],
  ["Il est important ___ l'environnement.", "de protéger", "à protéger", "que protéger", "protéger", "Il est + adjective + de + infinitive."],
  ["Je ferai tout pour que vous ___ réussir.", "puissiez", "pouvez", "pourrez", "pourriez", "Pour que takes the subjunctive."],
  ["___ la pluie, le festival a eu lieu.", "Malgré", "Bien que", "Grâce à", "Pourtant", "Malgré + noun. Bien que needs a verb in the subjunctive."],
  ["Elle travaille beaucoup, ___ son frère ne fait rien.", "alors que", "afin que", "parce que", "à cause de", "Alors que shows a contrast."]
];

const READS = [
  { id: "r1", theme: "Families and communities", kind: "Article", title: "La bibliothèque qui prête des perceuses",
    text: ["Dans l'ancienne gare de Valmorel-sur-Oise, on ne vient plus chercher un billet, mais une échelle, une machine à coudre ou une tente. Depuis trois ans, une association y tient une « bibliothèque d'objets ». Le principe est simple : pour vingt euros par an, chaque adhérent peut emprunter jusqu'à cinq objets par mois.",
      "« Une perceuse sert en moyenne quelques minutes dans toute sa vie », affirme Nadia Berthier, la fondatrice. « Pourquoi chaque foyer devrait-il en posséder une ? » Au départ, elle pensait surtout à l'écologie. Pourtant, ce sont les rencontres qui ont assuré le succès du projet. Le samedi matin, des retraités apprennent aux plus jeunes à réparer une lampe ; en échange, des lycéens les aident à remplir leurs démarches en ligne.",
      "Tout n'est pas parfait pour autant. Certains objets reviennent abîmés, et le local devient trop petit. La mairie a promis une salle plus grande, mais les travaux prennent du retard. En attendant, les bénévoles ont trouvé une solution : ils demandent aux adhérents de garder chez eux les objets les plus encombrants. « Finalement, sourit Nadia, c'est toute la ville qui est devenue une bibliothèque. »"],
    qs: [
      ["Quel est le but principal de l'article ?", "Présenter une initiative locale et ses effets", "Critiquer la mairie de la ville", "Vendre des outils d'occasion", "Expliquer comment réparer une lampe", "The article describes the project, why it works and what problems it has."],
      ["Qu'est-ce qui a assuré le succès du projet ?", "Les liens créés entre les habitants", "Le prix très bas des objets neufs", "L'aide financière de l'État", "La publicité sur Internet", "« Ce sont les rencontres qui ont assuré le succès du projet. »"],
      ["Que font les lycéens le samedi matin ?", "Ils aident les retraités avec les démarches en ligne", "Ils réparent la gare", "Ils vendent des billets", "Ils livrent les objets encombrants", "It's an exchange: retirees teach repair, students help with online paperwork."],
      ["Dans le texte, « encombrants » veut dire que les objets…", "prennent beaucoup de place", "coûtent très cher", "sont dangereux", "sont en mauvais état", "The room is too small, so members keep the bulky ones at home."],
      ["Que suggère la dernière phrase de Nadia ?", "Le partage dépasse maintenant les murs du local", "La bibliothèque va bientôt fermer", "Les habitants lisent davantage", "Elle regrette d'avoir créé l'association", "Objects now live in people's homes, so the whole town takes part."]] },
  { id: "r2", theme: "Art and creativity", kind: "Promotional text", title: "Devenez bénévole au festival Les Nuits du Port",
    text: ["Du 9 au 12 juillet, Les Nuits du Port fêtent leurs dix ans ! Rap marseillais, chanson québécoise, zouk antillais, mbalax sénégalais : quatre soirs pour voyager sans quitter les quais.",
      "Nous recherchons 150 bénévoles pour l'accueil du public, la traduction, la décoration et le tri des déchets. Aucune expérience n'est exigée : une formation gratuite aura lieu le 5 juillet. Vous devez avoir au moins 16 ans (autorisation parentale obligatoire pour les mineurs) et être disponible au minimum deux soirs sur quatre.",
      "En échange de votre aide, nous vous offrons les repas, un tee-shirt et l'accès à tous les concerts en dehors de vos heures de service. Le transport et l'hébergement restent à votre charge.",
      "Pour postuler, remplissez le formulaire en ligne avant le 15 mai. Les candidats retenus seront contactés par courriel au plus tard le 1er juin. Attention : l'an dernier, toutes les places ont été prises en dix jours !"],
    qs: [
      ["À qui s'adresse ce texte ?", "À des personnes prêtes à donner de leur temps", "À des musiciens professionnels", "À des propriétaires d'hôtels", "À des touristes qui veulent acheter un billet", "The festival is looking for bénévoles: volunteers."],
      ["Quelle condition faut-il remplir ?", "Pouvoir travailler au moins deux soirs", "Avoir déjà travaillé dans un festival", "Parler quatre langues", "Habiter près du port", "« Être disponible au minimum deux soirs sur quatre. »"],
      ["Qu'est-ce que les bénévoles doivent payer eux-mêmes ?", "Leur logement", "Leurs repas", "Leur formation", "Leurs billets de concert", "« Le transport et l'hébergement restent à votre charge. »"],
      ["Pourquoi le texte parle-t-il de l'an dernier ?", "Pour encourager à postuler vite", "Pour s'excuser d'un problème", "Pour comparer les artistes", "Pour annoncer une hausse des prix", "Places went in ten days, so it creates urgency."],
      ["Quelle perspective culturelle le programme met-il en valeur ?", "La diversité musicale du monde francophone", "La supériorité de la musique classique", "L'importance de la musique en anglais", "Le retour aux traditions d'un seul village", "The styles come from Marseille, Québec, the Antilles and Senegal."]] },
  { id: "r3", theme: "Contemporary life", kind: "Literary text", title: "Le dernier train",
    text: ["Quand Hélène arriva sur le quai, le chef de gare rangeait déjà sa lanterne. La pluie tombait depuis le matin, une pluie fine et têtue qui effaçait les contours du village. Elle posa sa valise, regarda l'horloge, puis la voie vide.",
      "« Il est parti depuis longtemps, mademoiselle », dit l'homme sans se retourner. « Il n'y en aura pas d'autre avant lundi. »",
      "Elle ne répondit pas. Pendant trois semaines, elle avait préparé ce départ en silence ; elle avait vendu sa bicyclette, écrit à sa cousine de Lyon, appris par cœur les horaires. Et voilà qu'elle s'était attardée devant la maison, incapable de fermer la porte. Une minute, peut-être deux. Assez.",
      "Le chef de gare finit par lever les yeux. Il vit la valise neuve, les chaussures trop fragiles pour la boue. « Ma femme a fait de la soupe », murmura-t-il. Hélène sentit monter un rire qu'elle ne comprenait pas. Pour la première fois depuis des mois, elle n'avait plus rien à décider."],
    qs: [
      ["Pourquoi Hélène a-t-elle manqué son train ?", "Elle a hésité au moment de quitter sa maison", "Elle s'est trompée d'horaire", "La pluie a bloqué la route", "Le train est parti en avance", "« Elle s'était attardée devant la maison, incapable de fermer la porte. »"],
      ["Que montrent la bicyclette vendue et la lettre à sa cousine ?", "Que son départ était soigneusement préparé", "Qu'elle voulait devenir riche", "Qu'elle allait revenir bientôt", "Qu'elle détestait voyager", "They're steps in a plan made over three weeks."],
      ["Que propose le chef de gare avec sa phrase sur la soupe ?", "Il l'invite chez lui, de façon indirecte", "Il lui demande de partir", "Il se plaint de sa femme", "Il veut lui vendre un repas", "It's an implicit invitation: he has noticed she's stranded."],
      ["Quel sentiment domine chez Hélène à la fin ?", "Un soulagement inattendu", "Une colère violente", "Une peur du chef de gare", "Une jalousie envers sa cousine", "She laughs and has nothing left to decide: relief."],
      ["Quel temps du passé est utilisé dans « arriva », « posa » et « vit » ?", "Le passé simple", "L'imparfait", "Le plus-que-parfait", "Le conditionnel", "The passé simple is a literary past. You need to recognize it, not write it."]] },
  { id: "r4", theme: "Science and technology", kind: "Article and data", title: "Dormir avec son téléphone",
    text: ["Le téléphone est souvent le dernier objet que les adolescents touchent avant de dormir, et le premier qu'ils cherchent au réveil. Un lycée de Nantes a voulu mesurer cette habitude. Pendant un mois, des élèves volontaires ont noté leur heure de coucher et l'endroit où ils laissaient leur appareil.",
      "Les résultats ont surpris les participants. « Je croyais dormir huit heures, raconte Mehdi, 17 ans. En réalité, j'en dormais six et demie. » Pour l'infirmière du lycée, il ne faut cependant pas tirer de conclusions trop rapides : « Les élèves les plus anxieux dorment moins bien et se servent davantage de leur téléphone. Il est difficile de dire lequel provoque l'autre. »",
      "Après l'enquête, un tiers des volontaires ont acheté un réveil classique. Les autres préfèrent garder leur téléphone, mais en mode avion."],
    table: ["Sommeil moyen selon la place du téléphone (chiffres fictifs)", ["Place du téléphone", "Élèves", "Sommeil"], [["Dans le lit", "42 %", "6 h 25"], ["Sur la table de nuit", "35 %", "7 h 05"], ["Dans une autre pièce", "23 %", "7 h 50"]]],
    qs: [
      ["Qu'est-ce que Mehdi a découvert ?", "Il dormait moins qu'il ne le pensait", "Il dormait plus que ses amis", "Son téléphone était en panne", "Il n'utilisait jamais son téléphone", "He believed eight hours, and it was six and a half."],
      ["Selon le tableau, quels élèves dorment le plus ?", "Ceux qui laissent leur téléphone dans une autre pièce", "Ceux qui dorment avec leur téléphone", "Ceux qui le posent sur la table de nuit", "Tous dorment autant", "7 h 50 is the highest average."],
      ["Quelle proportion d'élèves garde le téléphone dans la chambre ?", "77 %", "42 %", "35 %", "23 %", "In the bed (42 %) plus on the nightstand (35 %)."],
      ["Quelle est l'attitude de l'infirmière ?", "Elle est prudente face aux résultats", "Elle est convaincue que le téléphone est la seule cause", "Elle refuse de lire l'enquête", "Elle se moque des élèves", "She points out that anxiety could explain both: correlation isn't cause."],
      ["Quel est le rapport entre le tableau et l'article ?", "Le tableau illustre l'habitude étudiée dans l'article", "Le tableau contredit le témoignage de Mehdi", "Le tableau parle d'un autre pays", "Le tableau donne le prix des réveils", "Both describe where phones sleep and how long students do."]] },
  { id: "r5", theme: "Global contexts", kind: "Email", title: "Un échange avec Dakar",
    text: ["Objet : votre candidature au programme « Rivages »",
      "Madame, Monsieur,",
      "Nous avons bien reçu votre dossier et nous vous remercions de l'intérêt que vous portez à notre programme d'échange entre lycéens de Dakar et de Marseille. Votre projet sur la pollution des plages a retenu toute l'attention du jury.",
      "Avant de prendre une décision définitive, nous souhaiterions obtenir quelques précisions. D'une part, pourriez-vous nous expliquer comment vous partageriez les résultats avec les habitants des deux villes ? D'autre part, votre budget ne mentionne pas le matériel nécessaire au ramassage des déchets. Serait-il possible de nous faire parvenir une version corrigée ?",
      "Nous tenons à vous rappeler que les participants seront logés dans des familles d'accueil et que des cours d'initiation au wolof leur seront proposés chaque matin. Nous vous prions de bien vouloir nous répondre avant le 20 février.",
      "Dans l'attente de votre réponse, nous vous prions d'agréer, Madame, Monsieur, nos salutations distinguées.",
      "Aïssatou Ndiaye, coordinatrice"],
    qs: [
      ["Pourquoi Mme Ndiaye écrit-elle ce message ?", "Pour demander des informations supplémentaires", "Pour refuser une candidature", "Pour annoncer une décision finale", "Pour inviter à une fête", "« Nous souhaiterions obtenir quelques précisions. »"],
      ["Quel est le problème avec le budget ?", "Il manque une dépense", "Il est trop élevé", "Il est écrit en wolof", "Il est arrivé en retard", "The equipment for collecting waste isn't mentioned."],
      ["Qu'est-ce qui montre l'importance de l'immersion culturelle ?", "Les familles d'accueil et les cours de wolof", "La date limite du 20 février", "Le sujet sur les plages", "La formule de politesse", "Living with families and learning the local language are cultural immersion."],
      ["Quel est le ton du message ?", "Formel et encourageant", "Familier et amusant", "Sévère et menaçant", "Triste et nostalgique", "It uses vous, polite conditionals and praise for the project."],
      ["Que doit faire le candidat maintenant ?", "Répondre aux deux questions avant le 20 février", "Acheter un billet pour Dakar", "Trouver une famille d'accueil", "Changer de sujet", "One question on sharing results, one on the corrected budget."]] },
  { id: "r6", theme: "Language and culture", kind: "Opinion piece", title: "Mon accent n'est pas une erreur",
    text: ["J'ai grandi à Moncton, au Nouveau-Brunswick, où l'on passe du français à l'anglais dans une même phrase sans y penser. À la maison, personne ne s'en étonnait. C'est en arrivant à Paris pour mes études que j'ai découvert que j'avais un accent.",
      "On ne me le disait jamais méchamment. « C'est mignon », « On dirait une chanson ». Mais à force de sourires, j'ai commencé à parler moins, puis à parler autrement. Au téléphone, ma grand-mère m'a demandé pourquoi j'avais pris « une voix de télévision ».",
      "Une langue parlée sur cinq continents ne peut pas avoir une seule musique. Le français de Dakar, de Port-au-Prince ou de Bruxelles n'est pas une copie ratée de celui de Paris : c'est du français, tout simplement. Certes, une norme commune est utile pour écrire et se comprendre. Encore faut-il qu'elle ne serve pas à faire taire ceux qui parlent.",
      "Aujourd'hui, j'enseigne. Le premier jour, je dis à mes élèves : « Gardez votre accent, il raconte d'où vous venez. »"],
    qs: [
      ["Quelle est l'idée principale de l'auteur ?", "Toutes les façons de parler français sont légitimes", "Il faut adopter l'accent de Paris", "Le français va disparaître au Canada", "Les règles d'écriture sont inutiles", "« C'est du français, tout simplement. »"],
      ["Comment les remarques des Parisiens ont-elles influencé l'auteur ?", "Il s'est mis à cacher sa façon de parler", "Il a quitté Paris immédiatement", "Il est devenu chanteur", "Il s'est mis en colère contre sa grand-mère", "« J'ai commencé à parler moins, puis à parler autrement. »"],
      ["Que veut dire la grand-mère par « une voix de télévision » ?", "Une voix qui ne semble plus naturelle", "Une voix très forte", "Une voix célèbre", "Une voix d'enfant", "He had lost the way of speaking she knew."],
      ["Quelle concession l'auteur fait-il ?", "Une norme commune peut être utile", "Les accents rendent la communication impossible", "Sa grand-mère avait tort", "Paris est la capitale de la musique", "Certes introduces the concession: a shared norm helps with writing."],
      ["Quel conseil donne-t-il à ses élèves ?", "De conserver leur accent", "De parler plus lentement", "De regarder la télévision", "D'étudier à Paris", "« Gardez votre accent, il raconte d'où vous venez. »"]] }
];

// Audio scripts: [speaker, line]
const LISTENS = [
  { id: "l1", theme: "Contemporary life", kind: "Conversation", title: "Une chambre à louer", intro: "Inès phones Lucas about a room in a shared apartment.",
    lines: [["Lucas", "Allô ?"], ["Inès", "Bonjour, je m'appelle Inès. Je vous appelle au sujet de la chambre à louer. Est-ce qu'elle est toujours libre ?"], ["Lucas", "Oui, Inès, mais on peut se tutoyer. La chambre fait douze mètres carrés, et elle donne sur la cour. C'est petit, mais très calme."], ["Inès", "Le calme, c'est exactement ce que je cherche. Je prépare un concours de médecine. Et le loyer ?"], ["Lucas", "Quatre cent vingt euros, Internet compris. Par contre, l'électricité est en plus."], ["Inès", "D'accord. Et comment ça se passe entre les colocataires ?"], ["Lucas", "On est trois. Le dimanche soir, on dîne ensemble, c'est notre seule règle. Pour le ménage, on a un calendrier, même si Lucas, c'est-à-dire moi, l'oublie parfois !"], ["Inès", "Ça me rassure, moi aussi. Je pourrais visiter demain ?"], ["Lucas", "Demain, je travaille jusqu'à dix-huit heures. Passe plutôt vers dix-neuf heures."]],
    qs: [["Pourquoi Inès cherche-t-elle un endroit calme ?", "Elle prépare un concours", "Elle travaille la nuit", "Elle a un bébé", "Elle est musicienne", "« Je prépare un concours de médecine. »"], ["Qu'est-ce qui n'est pas compris dans le loyer ?", "L'électricité", "Internet", "La chambre", "Le calme", "« L'électricité est en plus. »"], ["Quelle est la seule règle des colocataires ?", "Manger ensemble le dimanche soir", "Ne jamais inviter d'amis", "Parler à voix basse", "Payer en avance", "« Le dimanche soir, on dîne ensemble, c'est notre seule règle. »"], ["Quand Inès va-t-elle visiter ?", "Demain vers dix-neuf heures", "Demain à dix-huit heures", "Dimanche soir", "Tout de suite", "Lucas works until 18h and suggests about 19h."]] },
  { id: "l2", theme: "Contemporary life", kind: "Announcement", title: "Au musée", intro: "A public announcement inside a museum.",
    lines: [["Annonce", "Mesdames et messieurs, bonjour et bienvenue au musée des Civilisations de la mer. En raison d'un problème technique, l'ascenseur principal est hors service. Les visiteurs à mobilité réduite sont invités à se présenter à l'accueil, où un membre de notre équipe les accompagnera."], ["Annonce", "La visite guidée de quatorze heures partira exceptionnellement du jardin, et non du hall d'entrée. Elle dure une heure et ne nécessite pas de réservation."], ["Annonce", "Nous vous rappelons que les photographies sont autorisées, à condition de ne pas utiliser le flash. Enfin, le musée fermera ce soir à dix-sept heures, au lieu de dix-neuf heures, à cause d'un concert privé. Merci de votre compréhension, et bonne visite."]],
    qs: [["Que doivent faire les visiteurs qui ne peuvent pas prendre l'escalier ?", "Aller à l'accueil", "Revenir demain", "Attendre dans le jardin", "Réserver une visite", "Staff will accompany them from the front desk."], ["Qu'est-ce qui change pour la visite guidée ?", "Le lieu de départ", "Le prix", "La durée", "La langue", "It leaves from the garden instead of the entrance hall."], ["Quelle est la règle pour les photos ?", "Elles sont permises sans flash", "Elles sont interdites", "Elles sont payantes", "Elles sont permises dans le jardin seulement", "« Autorisées, à condition de ne pas utiliser le flash. »"], ["Pourquoi le musée ferme-t-il plus tôt ?", "À cause d'un concert privé", "À cause de l'ascenseur", "À cause d'une grève", "À cause de la pluie", "It closes at 17h instead of 19h for a private concert."]] },
  { id: "l3", theme: "Art and creativity", kind: "Interview", title: "La kora et le rap", intro: "A radio host interviews Awa, a young musician (a fictional artist).",
    lines: [["Journaliste", "Awa, vous jouez de la kora, un instrument traditionnel d'Afrique de l'Ouest, mais vous rappez aussi. Comment ce mélange est-il né ?"], ["Awa", "Par accident ! Mon père est griot. Dans notre famille, on transmet la musique et l'histoire de génération en génération. Mais moi, à quinze ans, je n'écoutais que du rap. Un soir, j'ai rappé pendant que mon père jouait. Il s'est arrêté. J'ai cru qu'il était fâché."], ["Journaliste", "Et il l'était ?"], ["Awa", "Pas du tout. Il m'a dit : « Un griot raconte son époque. Toi, tu racontes la tienne. » Cette phrase a tout changé."], ["Journaliste", "Certains disent pourtant que vous abîmez la tradition."], ["Awa", "Je les comprends. Ils ont peur que quelque chose se perde. Mais une tradition qu'on enferme dans une vitrine, elle meurt. Des jeunes m'écrivent pour me demander où apprendre la kora. Pour moi, c'est la meilleure réponse."], ["Journaliste", "Et vos projets ?"], ["Awa", "J'aimerais ouvrir une école gratuite, dans mon quartier, pour que les filles puissent apprendre aussi. Pendant longtemps, cet instrument a surtout été réservé aux hommes."]],
    qs: [["Comment le père d'Awa a-t-il réagi à son rap ?", "Il l'a encouragée", "Il s'est fâché", "Il s'est moqué d'elle", "Il a arrêté la musique", "He told her that she tells the story of her own time."], ["Quel est le rôle du griot selon l'interview ?", "Transmettre la musique et l'histoire", "Fabriquer des instruments", "Organiser des concerts", "Enseigner le rap", "« On transmet la musique et l'histoire de génération en génération. »"], ["Que répond Awa à ceux qui la critiquent ?", "Une tradition doit évoluer pour vivre", "La tradition n'a aucune importance", "Ils n'ont jamais écouté sa musique", "Elle va arrêter le rap", "« Une tradition qu'on enferme dans une vitrine, elle meurt. »"], ["Pourquoi veut-elle ouvrir une école ?", "Pour donner accès à la kora aux filles", "Pour gagner plus d'argent", "Pour remplacer son père", "Pour quitter son quartier", "The instrument was mostly reserved for men."]] },
  { id: "l4", theme: "Global contexts", kind: "Report", title: "Le frigo de la rue", intro: "A short radio report on food waste.",
    lines: [["Reporter", "À première vue, c'est un réfrigérateur ordinaire. Sauf qu'il est installé sur un trottoir de Bruxelles, et que tout le monde peut l'ouvrir. On y dépose ce qu'on a en trop ; on y prend ce dont on a besoin. Sans carte, sans question."], ["Reporter", "Karim, boulanger, y laisse ses invendus chaque soir."], ["Karim", "Avant, je jetais une vingtaine de pains par jour. Ça me faisait mal au cœur. Maintenant, il ne reste plus rien le matin."], ["Reporter", "Mais le système a ses limites. En été, il faut vérifier les produits deux fois par jour, et les bénévoles manquent. Monique, une voisine, s'inquiète aussi d'autre chose."], ["Monique", "C'est généreux, bien sûr. Mais si on s'habitue au frigo, est-ce qu'on oublie de demander pourquoi des gens ont faim ?"], ["Reporter", "Une question que les organisateurs prennent au sérieux : ils ouvriront le mois prochain un bureau d'aide sociale, juste à côté."]],
    qs: [["Qui peut utiliser le réfrigérateur ?", "Tout le monde", "Seulement les membres", "Seulement les commerçants", "Les personnes qui ont une carte", "« Tout le monde peut l'ouvrir. Sans carte, sans question. »"], ["Pourquoi Karim participe-t-il ?", "Il n'aimait pas jeter du pain", "Il veut faire de la publicité", "La loi l'oblige", "Il cherche des bénévoles", "« Ça me faisait mal au cœur » refers to throwing bread away."], ["Quelle est l'inquiétude de Monique ?", "On risque d'ignorer les causes de la faim", "Le frigo fait trop de bruit", "Le pain est de mauvaise qualité", "Les voisins volent les produits", "She asks whether people will forget to ask why others are hungry."], ["Comment les organisateurs répondent-ils à cette critique ?", "En ouvrant un bureau d'aide sociale", "En fermant le frigo l'été", "En payant les bénévoles", "En déplaçant le frigo", "It opens next month, right next door."]] },
  { id: "l5", theme: "Science and technology", kind: "Voicemail", title: "Un message du laboratoire", intro: "A voicemail about an internship at a biology lab.",
    lines: [["Mme Tremblay", "Bonjour, ici Catherine Tremblay, du laboratoire de biologie marine de Rimouski. Je vous appelle à propos de votre stage. J'ai une bonne et une mauvaise nouvelle."], ["Mme Tremblay", "La bonne, c'est que votre candidature est acceptée. La mauvaise, c'est que le bateau de recherche est en réparation. Vous ne commencerez donc pas le trois juin, comme prévu, mais le dix."], ["Mme Tremblay", "D'ici là, j'aimerais que vous lisiez les deux articles que je vous ai envoyés sur les microplastiques. Ne vous inquiétez pas si vous ne comprenez pas tout : on en discutera ensemble."], ["Mme Tremblay", "Dernière chose : prévoyez des vêtements chauds. Même en juin, il fait froid sur le fleuve ! Rappelez-moi avant vendredi pour confirmer. Au revoir !"]],
    qs: [["Quelle est la mauvaise nouvelle ?", "Le stage commence plus tard", "La candidature est refusée", "Le laboratoire ferme", "Le stage est plus court", "It starts on June 10 instead of June 3."], ["Pourquoi la date a-t-elle changé ?", "Le bateau est en réparation", "Mme Tremblay est en vacances", "Il fait trop froid", "Les articles ne sont pas prêts", "« Le bateau de recherche est en réparation. »"], ["Que faut-il faire avant le début du stage ?", "Lire deux articles", "Écrire un rapport", "Réparer le bateau", "Passer un examen", "The two articles on microplastics."], ["Que doit-on faire avant vendredi ?", "Rappeler pour confirmer", "Acheter un billet", "Envoyer un article", "Arriver à Rimouski", "« Rappelez-moi avant vendredi pour confirmer. »"]] }
];

const ESSAYS = [
  { id: "e1", theme: "Contemporary life", q: "Faut-il interdire les téléphones portables dans les lycées ?",
    a: ["Article : « Une pause qui fait du bien »", "Depuis la rentrée, les élèves du lycée Jean-Moulin laissent leur téléphone dans un casier à l'entrée. Au début, beaucoup ont protesté. Six mois plus tard, le proviseur constate moins de conflits et davantage de conversations dans la cour. « On a recommencé à jouer aux cartes », s'amuse Jeanne, 16 ans. Les professeurs, eux, disent gagner plusieurs minutes de concentration à chaque cours. Pour les parents inquiets, un numéro d'urgence reste joignable toute la journée."],
    t: ["Opinions de 200 lycéens (chiffres fictifs)", ["Opinion", "Pour cent"], [["Le téléphone me distrait en classe", "64 %"], ["Il m'aide à apprendre", "51 %"], ["Je suis pour une interdiction totale", "22 %"], ["Je suis pour des règles claires", "70 %"]]],
    l: [["Professeur", "Je suis professeur d'histoire, et je suis contre l'interdiction. Mes élèves utilisent leur téléphone pour consulter des archives, enregistrer des témoignages et vérifier des informations. Si l'école interdit cet outil, qui leur apprendra à bien s'en servir ? À dix-huit ans, ils seront seuls devant leur écran. De plus, tous n'ont pas d'ordinateur à la maison. Je préfère fixer des règles avec eux : le téléphone reste dans le sac, sauf quand il sert au cours. La confiance s'apprend aussi."]] },
  { id: "e2", theme: "Art and creativity", q: "Les plateformes de streaming sont-elles une bonne chose pour les musiciens ?",
    a: ["Article : « Sans frontières »", "Il y a vingt ans, un jeune groupe de Cotonou avait peu de chances d'être entendu à Montréal. Aujourd'hui, il suffit d'une chanson et d'une connexion. Pour la chanteuse Mariam D., les plateformes ont tout changé : « Je n'ai jamais eu de maison de disques. Mon public m'a trouvée tout seul. » Elle remplit désormais des salles dans quatre pays. Les plateformes permettent aussi aux auditeurs de découvrir des styles qu'aucune radio locale ne diffusait."],
    t: ["D'où viennent les revenus de musiciens indépendants ? (chiffres fictifs)", ["Source", "Pour cent"], [["Concerts", "58 %"], ["Cours de musique", "21 %"], ["Streaming", "9 %"], ["Autres", "12 %"]]],
    l: [["Guitariste", "Je suis guitariste depuis quinze ans. On me dit souvent : « Tu as de la chance, tout le monde peut t'écouter ! » C'est vrai, tout le monde peut m'écouter, mais presque personne ne me paie. Avec des milliers d'écoutes, je peux à peine m'offrir un repas. Et puis, l'algorithme préfère les morceaux courts, qui se ressemblent. Certains collègues changent leur musique pour lui plaire. Moi, je refuse. Je voudrais que les plateformes partagent mieux l'argent, sinon beaucoup d'artistes abandonneront."]] },
  { id: "e3", theme: "Global contexts", q: "Les transports en commun devraient-ils être gratuits pour tous ?",
    a: ["Article : « Le bus pour tous »", "Dans la ville de Saint-Aubin, on monte dans le bus sans ticket depuis deux ans. Le nombre de passagers a presque doublé, et le centre-ville est plus calme. « Je peux enfin accepter un travail de l'autre côté de la ville », explique Sonia, mère de deux enfants. Les commerçants, d'abord sceptiques, ont vu revenir des clients. Pour le maire, la mobilité est un droit, au même titre que l'école."],
    t: ["Pourquoi ne prenez-vous pas le bus ? (chiffres fictifs)", ["Raison", "Pour cent"], [["Pas assez de bus", "46 %"], ["Trajet trop long", "31 %"], ["Prix trop élevé", "14 %"], ["Autre", "9 %"]]],
    l: [["Urbaniste", "La gratuité est une idée séduisante, mais je m'en méfie. Les bus coûtent cher : il faut payer les conducteurs, l'entretien, l'énergie. Si les passagers ne paient plus, la ville devra augmenter les impôts ou réduire le service. Or, quand on interroge les habitants, ils demandent surtout des bus plus fréquents. De plus, une partie des nouveaux passagers sont d'anciens piétons, pas d'anciens automobilistes. Je propose plutôt un tarif selon les revenus : gratuit pour ceux qui en ont besoin, et payant pour les autres."]] }
];

const PHRASES = [
  ["Introduce", ["De nos jours, la question de … divise l'opinion.", "Il convient de se demander si …", "Dans cet essai, je soutiendrai que …"]],
  ["Cite a source", ["Selon l'article, …", "D'après le tableau, 46 % des habitants …", "Comme l'affirme le professeur dans l'enregistrement, …"]],
  ["Add and develop", ["De plus, …", "Par ailleurs, …", "Prenons l'exemple de …", "Cela montre que …"]],
  ["Concede and refute", ["Certes, …, mais …", "Bien que cette idée soit séduisante, …", "Il est vrai que … ; cependant, …"]],
  ["Compare sources", ["Tandis que l'article défend …, l'enregistrement souligne …", "Les chiffres confirment / contredisent cette idée."]],
  ["Conclude", ["En fin de compte, …", "Tout bien considéré, il me semble que …", "Il serait donc souhaitable que … (+ subjonctif)"]]
];

const QUESTIONS = [
  "Pourquoi avez-vous choisi cet aspect de la musique pour votre projet ?",
  "Quelle est la découverte la plus surprenante de vos recherches ?",
  "Quel lien voyez-vous entre cette musique et l'identité de la communauté ?",
  "Comment les jeunes et les personnes âgées perçoivent-ils cette musique ?",
  "Quelle source a été la plus utile, et pourquoi ?",
  "En quoi cette pratique musicale ressemble-t-elle à celle de votre propre communauté ?",
  "Comment la technologie a-t-elle changé cette musique ?",
  "Dans quelles occasions cette musique est-elle jouée ou écoutée ?",
  "Quel message les artistes cherchent-ils à transmettre ?",
  "Si vous pouviez interviewer un musicien, que lui demanderiez-vous ?",
  "Est-ce que vos idées ont changé pendant vos recherches ? Expliquez.",
  "Faut-il protéger les musiques traditionnelles ? Pourquoi ?",
  "Quel rôle cette musique joue-t-elle dans les questions sociales ou politiques ?",
  "Que conseilleriez-vous à quelqu'un qui ne connaît pas cette musique ?"
];

const PLAN = [
  ["sujet", "My topic and question", "Quel aspect de la musique ? Quelle communauté francophone ?"],
  ["produit", "Product", "Une chanson, un instrument, un festival, un style…"],
  ["pratique", "Practice", "Qui joue, écoute, danse ? Quand et comment ?"],
  ["perspective", "Perspective", "Quelles valeurs ou croyances cela révèle-t-il ?"],
  ["sources", "What my sources say", "Selon … ; d'après …"],
  ["comparaison", "Link to my own community", "Contrairement à … ; de même que …"],
  ["conclusion", "My conclusion", "Ce que j'ai appris, c'est que …"]
];

