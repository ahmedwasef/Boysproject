import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { addRings } from '../store/gameState';
import { PomodoroTimer } from '../components/PomodoroTimer';

type Subject = 'maths' | 'francais' | 'sciences' | 'geographie' | 'histoire';

interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
  explanation: string; // why the correct answer is right
  hint: string;        // how to approach/interpret the question
}

const subjectConfig: Record<Subject, { label: string; icon: string; color: string }> = {
  maths:      { label: 'Mathématiques', icon: '🔢', color: '#00d4ff' },
  francais:   { label: 'Français',       icon: '📖', color: '#00ff88' },
  sciences:   { label: 'Sciences',       icon: '🔬', color: '#9d4edd' },
  geographie: { label: 'Géographie',     icon: '🗺️', color: '#ffd700' },
  histoire:   { label: 'Histoire',       icon: '📜', color: '#ff6b6b' },
};

const subjectUnits: Record<Subject, string[]> = {
  maths:      ['Arithmétique & Fractions', 'Algèbre', 'Géométrie & %', 'Statistiques'],
  francais:   ['Lecture & Compréhension', 'Grammaire', 'Conjugaison', 'Expression écrite'],
  sciences:   ['Matière & Énergie', 'Biologie', 'Physique', 'Technologie'],
  geographie: ['Continents & Pays', 'Géographie physique', 'Québec & Canada', 'Population mondiale'],
  histoire:   ['Nouvelle-France', 'Canada Confédéré', 'Monde moderne', 'Époque contemporaine'],
};

const quizData: Record<Subject, QuizQuestion[][]> = {
  maths: [
    // Unit 1 — Arithmétique & Fractions
    [
      {
        q: `Calcule : −8 + 5 = ?`,
        options: [`−3`, `3`, `−13`, `13`],
        correct: 0,
        hint: `Sur la droite des nombres, commence à −8 et avance de 5 vers la droite.`,
        explanation: `−8 + 5 = −3. On part de −8 et on monte de 5 : −8 → −7 → −6 → −5 → −4 → −3. Quand on additionne un positif à un négatif, on se rapproche de zéro.`,
      },
      {
        q: `Quelle fraction est équivalente à 2/4 ?`,
        options: [`1/2`, `2/3`, `3/4`, `1/4`],
        correct: 0,
        hint: `Simplifie 2/4 en divisant le numérateur et le dénominateur par le même nombre.`,
        explanation: `2/4 = 1/2 car on divise le haut (2) et le bas (4) par 2. 2÷2 = 1 et 4÷2 = 2, donc 2/4 = 1/2. Deux quarts d'une pizza, c'est la même chose qu'une moitié.`,
      },
      {
        q: `L'aire d'un rectangle de 6 cm × 4 cm ?`,
        options: [`10 cm²`, `20 cm²`, `24 cm²`, `48 cm²`],
        correct: 2,
        hint: `L'aire d'un rectangle = longueur × largeur.`,
        explanation: `Aire = 6 × 4 = 24 cm². Le périmètre aurait été 2×(6+4) = 20 cm, mais l'aire mesure la surface intérieure, donc c'est longueur × largeur = 24 cm².`,
      },
      {
        q: `Résous : 3x = 12, x = ?`,
        options: [`4`, `3`, `9`, `36`],
        correct: 0,
        hint: `Pour isoler x, divise les deux côtés par 3.`,
        explanation: `3x = 12 → x = 12 ÷ 3 = 4. On vérifie : 3 × 4 = 12 ✓. L'idée est d'effectuer l'opération inverse (diviser) pour libérer x.`,
      },
      {
        q: `Sur 100 élèves, 40 % aiment le soccer. Combien ?`,
        options: [`60`, `40`, `20`, `30`],
        correct: 1,
        hint: `% veut dire "pour cent". 40 % de 100 = 40 × (100 ÷ 100).`,
        explanation: `40 % de 100 = 40. Le signe % signifie "sur 100", donc 40 % de 100 élèves = 40 élèves. Si c'était 40 % de 200 élèves, ça ferait 80.`,
      },
    ],
    // Unit 2 — Algèbre
    [
      {
        q: `Simplifie : 2x + 3x = ?`,
        options: [`5x`, `6x`, `5x²`, `2x+3`],
        correct: 0,
        hint: `On additionne les termes semblables (ceux qui ont le même x).`,
        explanation: `2x + 3x = 5x. Imagine que x est une boîte : 2 boîtes + 3 boîtes = 5 boîtes. On n'élève pas au carré, on additionne juste les coefficients (2 + 3 = 5).`,
      },
      {
        q: `Résous : x + 7 = 15, x = ?`,
        options: [`8`, `22`, `7`, `15`],
        correct: 0,
        hint: `Isole x en soustrayant 7 des deux côtés.`,
        explanation: `x + 7 = 15 → x = 15 − 7 = 8. Vérification : 8 + 7 = 15 ✓. L'opération inverse de l'addition est la soustraction.`,
      },
      {
        q: `Si x = 3, calcule : 2x + 1 = ?`,
        options: [`5`, `7`, `8`, `6`],
        correct: 1,
        hint: `Remplace x par 3, puis effectue les calculs.`,
        explanation: `2x + 1 = 2(3) + 1 = 6 + 1 = 7. On substitue x = 3 dans l'expression. Attention à l'ordre : multiplication avant addition.`,
      },
      {
        q: `Un robot avance à 2x km/h pendant 3 h. Distance ?`,
        options: [`6x`, `5x`, `2x+3`, `6`],
        correct: 0,
        hint: `Distance = vitesse × temps.`,
        explanation: `Distance = 2x × 3 = 6x km. La formule est Vitesse × Temps = Distance. Comme la vitesse contient x, la distance est aussi en termes de x.`,
      },
      {
        q: `Résous : 2x − 4 = 8, x = ?`,
        options: [`6`, `4`, `2`, `12`],
        correct: 0,
        hint: `D'abord ajoute 4 des deux côtés, puis divise par 2.`,
        explanation: `2x − 4 = 8 → 2x = 8 + 4 = 12 → x = 12 ÷ 2 = 6. Vérification : 2(6) − 4 = 12 − 4 = 8 ✓.`,
      },
    ],
    // Unit 3 — Géométrie & %
    [
      {
        q: `Calcule : 15 % de 200 = ?`,
        options: [`15`, `30`, `20`, `25`],
        correct: 1,
        hint: `15 % = 15/100. Multiplie 200 par 15, puis divise par 100.`,
        explanation: `15 % de 200 = (15 ÷ 100) × 200 = 0,15 × 200 = 30. Astuce rapide : 10 % de 200 = 20, puis 5 % de 200 = 10, donc 15 % = 20 + 10 = 30.`,
      },
      {
        q: `Quel est le périmètre d'un carré de côté 7 cm ?`,
        options: [`14 cm`, `28 cm`, `49 cm`, `21 cm`],
        correct: 1,
        hint: `Un carré a 4 côtés égaux. Périmètre = 4 × côté.`,
        explanation: `Périmètre = 4 × 7 = 28 cm. Ne pas confondre avec l'aire (7 × 7 = 49 cm²). Le périmètre mesure le contour (le tour), l'aire mesure la surface intérieure.`,
      },
      {
        q: `2³ = ?`,
        options: [`6`, `8`, `9`, `4`],
        correct: 1,
        hint: `2³ veut dire 2 multiplié par lui-même 3 fois.`,
        explanation: `2³ = 2 × 2 × 2 = 4 × 2 = 8. L'exposant indique combien de fois on multiplie le nombre par lui-même. Ne pas confondre avec 2 × 3 = 6.`,
      },
      {
        q: `Factorise : 6x + 9 = ?`,
        options: [`3(2x + 3)`, `6(x + 3)`, `2(3x + 9)`, `9(x + 1)`],
        correct: 0,
        hint: `Trouve le plus grand facteur commun entre 6 et 9.`,
        explanation: `PGCD de 6 et 9 = 3. Donc 6x + 9 = 3(2x + 3). Vérification : 3 × 2x = 6x et 3 × 3 = 9 ✓. Factoriser, c'est mettre en évidence le facteur commun.`,
      },
      {
        q: `−3 × (−4) = ?`,
        options: [`−12`, `12`, `−7`, `7`],
        correct: 1,
        hint: `Règle des signes : négatif × négatif = positif.`,
        explanation: `−3 × (−4) = +12. La règle est simple : deux signes identiques donnent +, deux signes différents donnent −. Négatif × négatif = positif.`,
      },
    ],
    // Unit 4 — Statistiques
    [
      {
        q: `L'hypoténuse d'un triangle rectangle de côtés 3 et 4 ?`,
        options: [`5`, `7`, `6`, `4,5`],
        correct: 0,
        hint: `Théorème de Pythagore : a² + b² = c².`,
        explanation: `3² + 4² = 9 + 16 = 25, donc c = √25 = 5. Le triangle 3-4-5 est un triangle rectangle célèbre. L'hypoténuse est toujours le côté le plus long.`,
      },
      {
        q: `Simplifie : (2x + 4) ÷ 2 = ?`,
        options: [`x + 2`, `2x + 2`, `x + 4`, `x + 8`],
        correct: 0,
        hint: `Divise chaque terme par 2.`,
        explanation: `(2x + 4) ÷ 2 = 2x/2 + 4/2 = x + 2. On divise chaque terme séparément. C'est comme distribuer la division sur chaque terme de la somme.`,
      },
      {
        q: `40 % de 80 = ?`,
        options: [`20`, `32`, `40`, `48`],
        correct: 1,
        hint: `40 % = 40/100 = 2/5. Calcule 80 × 0,40.`,
        explanation: `40 % de 80 = 0,40 × 80 = 32. Astuce : 10 % de 80 = 8, donc 40 % = 4 × 8 = 32.`,
      },
      {
        q: `Résous : 5x + 3 = 18, x = ?`,
        options: [`3`, `4`, `5`, `2`],
        correct: 0,
        hint: `Soustrait 3 des deux côtés, puis divise par 5.`,
        explanation: `5x + 3 = 18 → 5x = 18 − 3 = 15 → x = 15 ÷ 5 = 3. Vérification : 5(3) + 3 = 15 + 3 = 18 ✓.`,
      },
      {
        q: `Arrondis 3,756 au centième ?`,
        options: [`3,75`, `3,76`, `3,7`, `3,8`],
        correct: 1,
        hint: `Le centième est la 2ᵉ décimale. Regarde le chiffre à la 3ᵉ décimale (6) pour décider.`,
        explanation: `3,756 arrondi au centième = 3,76. Le chiffre en millième est 6 (≥ 5), donc on arrondit le centième 5 vers le haut → 6. Règle : si le chiffre suivant est ≥ 5, on arrondit au-dessus.`,
      },
    ],
  ],

  francais: [
    // Unit 1 — Lecture & Compréhension
    [
      {
        q: `Dans 'Le robot courut rapidement', quel est le verbe ?`,
        options: [`robot`, `courut`, `rapidement`, `le`],
        correct: 1,
        hint: `Le verbe exprime l'action. Demande-toi : qu'est-ce que le robot fait ?`,
        explanation: `"Courut" est le verbe (passé simple de "courir"). "Robot" est le sujet, "rapidement" est un adverbe (il décrit comment), et "le" est un article.`,
      },
      {
        q: `Synonyme de 'rapide' ?`,
        options: [`lent`, `vif`, `lourd`, `calme`],
        correct: 1,
        hint: `Un synonyme est un mot qui veut dire la même chose. Lequel évoque la vitesse ?`,
        explanation: `"Vif" signifie rapide, prompt, alerte. "Lent" est l'antonyme (opposé). "Lourd" et "calme" n'ont rien à voir avec la vitesse.`,
      },
      {
        q: `Quel temps est utilisé dans 'il mange' ?`,
        options: [`passé`, `futur`, `présent`, `imparfait`],
        correct: 2,
        hint: `L'action se passe maintenant, au moment où on parle.`,
        explanation: `"Il mange" est au présent de l'indicatif. Le présent décrit une action en cours. "Il mangeait" = imparfait, "il mangera" = futur, "il a mangé" = passé composé.`,
      },
      {
        q: `Trouve la faute : 'Les robots sont puissant'`,
        options: [`Les`, `robots`, `sont`, `puissant → puissants`],
        correct: 3,
        hint: `L'adjectif doit s'accorder en genre et en nombre avec le nom qu'il qualifie.`,
        explanation: `"Les robots" est masculin pluriel, donc l'adjectif "puissant" doit prendre un s : "puissants". Règle d'accord : adjectif = même genre et nombre que le nom.`,
      },
      {
        q: `'Sonic franchit la ligne d'arrivée en premier' — qui a gagné ?`,
        options: [`Eggman`, `Tails`, `Sonic`, `Shadow`],
        correct: 2,
        hint: `Lis attentivement la phrase. Qui est le sujet de l'action ?`,
        explanation: `Sonic a gagné. C'est lui le sujet du verbe "franchit". Franchir la ligne en premier = arriver premier = gagner la course. Inférence directe du texte.`,
      },
    ],
    // Unit 2 — Grammaire
    [
      {
        q: `Quel est le sujet dans 'Mon ami joue au soccer' ?`,
        options: [`joue`, `soccer`, `Mon ami`, `au`],
        correct: 2,
        hint: `Pose la question "Qui est-ce qui joue ?"`,
        explanation: `"Mon ami" est le sujet. Pour trouver le sujet, on demande "Qui/Qu'est-ce qui + verbe ?" → "Qui joue ?" → "Mon ami" joue. "Joue" est le verbe, "au soccer" est le complément.`,
      },
      {
        q: `Antonyme de 'courageux' ?`,
        options: [`brave`, `fort`, `peureux`, `heureux`],
        correct: 2,
        hint: `Un antonyme est un mot de sens contraire.`,
        explanation: `"Peureux" est l'antonyme de "courageux". Brave et fort sont des synonymes de courageux. Heureux désigne un sentiment, pas un caractère en rapport avec la peur.`,
      },
      {
        q: `Conjugue 'aller' à la 1ʳᵉ pers. du futur : 'Je ___'`,
        options: [`aille`, `irai`, `allais`, `vais`],
        correct: 1,
        hint: `Au futur simple, le verbe "aller" est irrégulier : il utilise le radical "ir-".`,
        explanation: `"J'irai" est le futur simple de "aller". "Aille" = subjonctif présent, "allais" = imparfait, "vais" = présent. Au futur : j'irai, tu iras, il ira…`,
      },
      {
        q: `Le pluriel de 'cheval' est ?`,
        options: [`chevals`, `chevales`, `chevaux`, `chevals`],
        correct: 2,
        hint: `Certains mots en -al ont un pluriel irrégulier en -aux.`,
        explanation: `"Cheval" → "chevaux". Les noms en -al font généralement leur pluriel en -aux (cheval, chevaux ; journal, journaux ; animal, animaux). C'est une règle à mémoriser.`,
      },
      {
        q: `Type de phrase : 'Vas-tu à l'école ?'`,
        options: [`déclarative`, `exclamative`, `interrogative`, `impérative`],
        correct: 2,
        hint: `La phrase pose une question, elle se termine par un point d'interrogation.`,
        explanation: `C'est une phrase interrogative car elle pose une question (marquée par le point d'interrogation et l'inversion sujet-verbe). Déclarative = affirmation, impérative = ordre, exclamative = émotion forte.`,
      },
    ],
    // Unit 3 — Conjugaison
    [
      {
        q: `Quel est le complément dans 'Je mange une pomme' ?`,
        options: [`Je`, `mange`, `une pomme`, `une`],
        correct: 2,
        hint: `Le complément d'objet direct répond à la question "Je mange quoi ?"`,
        explanation: `"Une pomme" est le complément d'objet direct (COD). On trouve le COD en posant "Je mange quoi ?" → une pomme. "Je" = sujet, "mange" = verbe.`,
      },
      {
        q: `Le participe passé de 'finir' est ?`,
        options: [`fini`, `finissant`, `finira`, `finisse`],
        correct: 0,
        hint: `Le participe passé des verbes en -ir se termine souvent en -i.`,
        explanation: `"Fini" est le participe passé de "finir". On l'utilise dans "j'ai fini". "Finissant" = participe présent, "finira" = futur, "finisse" = subjonctif présent.`,
      },
      {
        q: `Quel déterminant est 'ce' ?`,
        options: [`article`, `possessif`, `démonstratif`, `numéral`],
        correct: 2,
        hint: `"Ce" sert à désigner quelque chose précis, à le montrer.`,
        explanation: `"Ce" est un déterminant démonstratif. Il sert à désigner, montrer : "ce livre", "ce robot". Les articles sont "le, la, les", les possessifs "mon, ton, son".`,
      },
      {
        q: `Quel figure de style est 'il est fort comme un lion' ?`,
        options: [`métaphore`, `comparaison`, `personnification`, `hyperbole`],
        correct: 1,
        hint: `Y a-t-il un mot de comparaison ("comme", "tel", "aussi… que") ?`,
        explanation: `C'est une comparaison car elle utilise le mot "comme". La métaphore dirait "il est un lion" (sans "comme"). La personnification donnerait des qualités humaines à un animal ou objet.`,
      },
      {
        q: `'Les feuilles tombent.' Le sujet est ?`,
        options: [`tombent`, `Les`, `feuilles`, `Les feuilles`],
        correct: 3,
        hint: `Le sujet inclut le déterminant et le nom. Qui tombe ?`,
        explanation: `"Les feuilles" est le sujet complet. Le sujet comprend le déterminant ("Les") et le nom ("feuilles"). On ne sépare pas le déterminant du nom quand on identifie le sujet.`,
      },
    ],
    // Unit 4 — Expression écrite
    [
      {
        q: `Genre de texte : une histoire avec des personnages imaginaires ?`,
        options: [`documentaire`, `informatif`, `narratif`, `argumentatif`],
        correct: 2,
        hint: `Quel type de texte raconte une histoire avec des personnages ?`,
        explanation: `Un texte narratif raconte une histoire avec des personnages, un lieu, une intrigue. Le documentaire informe sur un sujet réel, l'argumentatif convainc, l'informatif décrit des faits.`,
      },
      {
        q: `Accord correct : 'Elles sont ___' (beau) ?`,
        options: [`beau`, `belle`, `beaux`, `belles`],
        correct: 3,
        hint: `"Elles" = féminin pluriel. L'adjectif doit s'accorder.`,
        explanation: `"Elles sont belles." "Elles" est féminin pluriel → adjectif féminin pluriel = belles. Beau (masc. sing.), bel (masc. devant voyelle), beaux (masc. plur.), belle (fém. sing.), belles (fém. plur.).`,
      },
      {
        q: `Un synonyme de 'regarder' est ?`,
        options: [`entendre`, `observer`, `toucher`, `sentir`],
        correct: 1,
        hint: `"Regarder" utilise les yeux. Lequel des choix fait pareil ?`,
        explanation: `"Observer" est un synonyme de "regarder" (les deux font appel à la vue). "Entendre" = oreilles, "toucher" = mains, "sentir" = nez.`,
      },
      {
        q: `Dans 'je parlerai', quel temps est utilisé ?`,
        options: [`imparfait`, `futur simple`, `conditionnel`, `passé composé`],
        correct: 1,
        hint: `La terminaison "-rai" est une marque du futur simple.`,
        explanation: `"Je parlerai" est au futur simple. Les terminaisons du futur sont : -rai, -ras, -ra, -rons, -rez, -ront. L'imparfait = "je parlais", le conditionnel = "je parlerais".`,
      },
      {
        q: `Le préfixe 're-' dans 'relire' signifie ?`,
        options: [`avant`, `après`, `encore`, `contre`],
        correct: 2,
        hint: `"Relire" = lire à nouveau. Le préfixe modifie le sens du verbe.`,
        explanation: `"Re-" signifie "encore une fois" ou "de nouveau". Relire = lire encore, refaire = faire encore, recommencer = commencer encore. Ce préfixe indique une répétition.`,
      },
    ],
  ],

  sciences: [
    // Unit 1 — Matière & Énergie
    [
      {
        q: `Quel état a une forme ET un volume définis ?`,
        options: [`liquide`, `gaz`, `solide`, `plasma`],
        correct: 2,
        hint: `Pense à un cube de glace : sa forme change-t-elle si tu le déplaces ?`,
        explanation: `Le solide a une forme et un volume fixes. Le liquide a un volume fixe mais prend la forme de son contenant. Le gaz n'a ni forme ni volume propres, il remplit tout l'espace disponible.`,
      },
      {
        q: `L'imprimante 3D construit les objets couche par couche ?`,
        options: [`Vrai`, `Faux`],
        correct: 0,
        hint: `Observe comment une imprimante 3D travaille dans les vidéos.`,
        explanation: `Vrai. L'imprimante 3D dépose le matériau (souvent du plastique fondu) couche par couche de bas en haut. Ce procédé s'appelle "fabrication additive".`,
      },
      {
        q: `Énergie renouvelable ?`,
        options: [`pétrole`, `charbon`, `gaz`, `soleil`],
        correct: 3,
        hint: `Une énergie est renouvelable si elle ne s'épuise pas et se régénère naturellement.`,
        explanation: `Le soleil est une énergie renouvelable : il rayonne en permanence et ne s'épuise pas à l'échelle humaine. Le pétrole, le charbon et le gaz sont des combustibles fossiles qui mettent des millions d'années à se former.`,
      },
      {
        q: `L'écosystème comprend les vivants ET leur environnement ?`,
        options: [`Vrai`, `Faux`],
        correct: 0,
        hint: `Un écosystème inclut la partie biotique (vivants) et abiotique (non-vivants).`,
        explanation: `Vrai. Un écosystème = êtres vivants (plantes, animaux, bactéries) + leur milieu physique (eau, sol, air, température). Exemple : un lac avec ses poissons, algues, eau et sédiments.`,
      },
      {
        q: `Technologie utilisant des ondes radio ?`,
        options: [`WiFi`, `câble électrique`, `fibre optique`, `eau`],
        correct: 0,
        hint: `Le WiFi fonctionne sans fil. Comment transmet-il les données ?`,
        explanation: `Le WiFi utilise des ondes radio (dans la bande 2,4 GHz ou 5 GHz) pour transmettre des données sans fil. La fibre utilise la lumière, le câble électrique utilise des électrons.`,
      },
    ],
    // Unit 2 — Biologie
    [
      {
        q: `Quelle cellule est la plus petite unité du vivant ?`,
        options: [`organe`, `tissu`, `cellule`, `système`],
        correct: 2,
        hint: `Pense à l'organisation du vivant, du plus petit au plus grand.`,
        explanation: `La cellule est la plus petite unité vivante. Les cellules forment des tissus, les tissus forment des organes, les organes forment des systèmes (ex. système digestif).`,
      },
      {
        q: `La photosynthèse produit de l'oxygène ?`,
        options: [`Vrai`, `Faux`],
        correct: 0,
        hint: `La photosynthèse transforme CO₂ + eau + lumière en quoi ?`,
        explanation: `Vrai. Formule de la photosynthèse : CO₂ + H₂O + lumière → glucose + O₂. Les plantes absorbent du dioxyde de carbone et libèrent de l'oxygène. C'est pour ça que les forêts sont essentielles.`,
      },
      {
        q: `Le fer est un matériau ?`,
        options: [`plastique`, `métal`, `bois`, `céramique`],
        correct: 1,
        hint: `Le fer est extrait d'une mine. Il conduit l'électricité et est magnétique.`,
        explanation: `Le fer est un métal. Les métaux sont généralement durs, conducteurs d'électricité et de chaleur, et brillants. Le plastique est polymère, le bois est organique, la céramique est minérale cuite.`,
      },
      {
        q: `L'eau bout à quelle température ?`,
        options: [`50 °C`, `75 °C`, `100 °C`, `120 °C`],
        correct: 2,
        hint: `C'est une valeur standard au niveau de la mer, à pression atmosphérique normale.`,
        explanation: `L'eau bout à 100 °C (à pression atmosphérique standard). En altitude, la pression est plus faible et l'eau bout à moins de 100 °C. Elle gèle à 0 °C.`,
      },
      {
        q: `Un circuit en série a combien de chemins ?`,
        options: [`1`, `2`, `3`, `plusieurs`],
        correct: 0,
        hint: `Dans un circuit en série, les composants sont branchés bout à bout.`,
        explanation: `Dans un circuit en série, il n'y a qu'un seul chemin pour le courant. Si un élément tombe en panne, tout s'arrête. En parallèle, il y a plusieurs chemins.`,
      },
    ],
    // Unit 3 — Physique
    [
      {
        q: `La gravité est une force de ?`,
        options: [`répulsion`, `attraction`, `rotation`, `friction`],
        correct: 1,
        hint: `La gravité fait tomber les objets vers le bas. Vers ou contre le sol ?`,
        explanation: `La gravité est une force d'attraction. Elle attire les objets vers le centre de la Terre. C'est Newton qui l'a formalisée en observant une pomme tomber. La gravité nous maintient au sol.`,
      },
      {
        q: `Symbole chimique de l'eau ?`,
        options: [`H₂O`, `CO₂`, `O₂`, `NaCl`],
        correct: 0,
        hint: `L'eau est composée de deux atomes d'hydrogène et un atome d'oxygène.`,
        explanation: `H₂O : H = hydrogène (×2), O = oxygène (×1). CO₂ = dioxyde de carbone, O₂ = oxygène pur, NaCl = sel de table.`,
      },
      {
        q: `Quelle planète est la plus proche du Soleil ?`,
        options: [`Vénus`, `Terre`, `Mercure`, `Mars`],
        correct: 2,
        hint: `Mémorise l'ordre : Mon Vélo Terrestre…`,
        explanation: `Mercure est la planète la plus proche du Soleil. Ordre : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune. Mercure est aussi la plus petite planète.`,
      },
      {
        q: `La Lune est un satellite naturel de la Terre ?`,
        options: [`Vrai`, `Faux`],
        correct: 0,
        hint: `Un satellite naturel est un corps céleste qui orbite autour d'une planète.`,
        explanation: `Vrai. La Lune orbite autour de la Terre, elle est donc son satellite naturel. La Terre elle-même est un satellite du Soleil (et tous deux sont des corps naturels, pas artificiels).`,
      },
      {
        q: `Énergie d'une chute d'eau = énergie ?`,
        options: [`chimique`, `nucléaire`, `hydraulique`, `thermique`],
        correct: 2,
        hint: `"Hydro" vient du grec pour "eau".`,
        explanation: `L'énergie d'une chute d'eau est hydraulique (ou hydroélectrique). C'est l'énergie cinétique de l'eau en mouvement convertie en électricité dans les barrages.`,
      },
    ],
    // Unit 4 — Technologie
    [
      {
        q: `L'ADN est le support de l'hérédité ?`,
        options: [`Vrai`, `Faux`],
        correct: 0,
        hint: `L'ADN contient toutes les instructions génétiques d'un être vivant.`,
        explanation: `Vrai. L'ADN (acide désoxyribonucléique) contient le code génétique transmis de parents à enfants. Il est présent dans chaque cellule du corps et détermine nos caractéristiques héréditaires.`,
      },
      {
        q: `L'air est composé principalement de ?`,
        options: [`oxygène`, `dioxyde de carbone`, `azote`, `argon`],
        correct: 2,
        hint: `L'air n'est pas composé principalement du gaz qu'on respire.`,
        explanation: `L'air est composé à 78 % d'azote, 21 % d'oxygène, et 1 % d'autres gaz. On respire l'oxygène mais il est minoritaire. Le CO₂ ne représente que 0,04 % de l'air.`,
      },
      {
        q: `Réaction chimique : bois qui brûle ?`,
        options: [`physique`, `chimique`, `biologique`, `nucléaire`],
        correct: 1,
        hint: `Une réaction chimique produit de nouvelles substances. Le bois brûlé peut-il redevenir du bois ?`,
        explanation: `Brûler du bois est une réaction chimique (combustion) : le bois + oxygène → cendres + CO₂ + eau. C'est irréversible. Une réaction physique (ex. : couper le bois) ne change pas la composition.`,
      },
      {
        q: `Vitesse de la lumière (arrondi) ?`,
        options: [`300 000 km/s`, `150 000 km/s`, `600 000 km/s`, `30 000 km/s`],
        correct: 0,
        hint: `La lumière parcourt environ 300 000 km en une seconde.`,
        explanation: `La lumière voyage à environ 300 000 km/s dans le vide. En une seconde, elle pourrait faire 7,5 fois le tour de la Terre. C'est la vitesse maximale dans l'univers selon la physique.`,
      },
      {
        q: `L'imprimante 3D utilise quel processus ?`,
        options: [`soustraction`, `injection`, `addition`, `fusion seule`],
        correct: 2,
        hint: `On ajoute de la matière couche par couche.`,
        explanation: `L'impression 3D est un processus additif (fabrication additive) : on ajoute de la matière. La soustraction = enlever de la matière (fraisage). L'injection = pousser du plastique fondu dans un moule.`,
      },
    ],
  ],

  geographie: [
    // Unit 1 — Continents & Pays
    [
      {
        q: `Continent le plus grand ?`,
        options: [`Amérique`, `Europe`, `Asie`, `Afrique`],
        correct: 2,
        hint: `La Chine, l'Inde, la Russie et tout le Moyen-Orient sont dans le même continent.`,
        explanation: `L'Asie est le plus grand continent (44 millions km²). L'Afrique est 2ᵉ (30 millions km²), l'Amérique est divisée en Nord (24 millions km²) et Sud (18 millions km²). L'Europe est la plus petite.`,
      },
      {
        q: `Capitale du Canada ?`,
        options: [`Toronto`, `Montréal`, `Ottawa`, `Vancouver`],
        correct: 2,
        hint: `Ce n'est pas la plus grande ville, mais la capitale politique.`,
        explanation: `Ottawa est la capitale du Canada (en Ontario). Toronto est la plus grande ville. Montréal est la métropole du Québec. La capitale est choisie pour des raisons politiques, pas de taille.`,
      },
      {
        q: `Fleuve traversant Montréal ?`,
        options: [`Outaouais`, `Richelieu`, `Saint-Laurent`, `Saguenay`],
        correct: 2,
        hint: `C'est le plus grand fleuve du Québec, visible depuis le Vieux-Port.`,
        explanation: `Le Saint-Laurent longe Montréal. C'est un fleuve majeur qui relie les Grands Lacs à l'Atlantique. L'Outaouais sépare l'Ontario du Québec, le Saguenay est au nord du Québec.`,
      },
      {
        q: `Combien de continents ?`,
        options: [`5`, `7`, `6`, `8`],
        correct: 1,
        hint: `Compte : Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Asie, Europe, Océanie.`,
        explanation: `Il y a 7 continents : Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Asie, Europe, Océanie. Certains pays comme la Russie et l'Égypte sont à cheval sur deux continents.`,
      },
      {
        q: `Pays le plus peuplé du monde ?`,
        options: [`USA`, `Inde`, `Chine`, `Brésil`],
        correct: 1,
        hint: `Ce pays a dépassé la Chine en 2023 pour la première place.`,
        explanation: `L'Inde a dépassé la Chine en 2023 avec plus de 1,4 milliard d'habitants. La Chine était 1ʳᵉ pendant des décennies, mais sa population a stagné avec la politique de l'enfant unique.`,
      },
    ],
    // Unit 2 — Géographie physique
    [
      {
        q: `Plus grand océan ?`,
        options: [`Atlantique`, `Indien`, `Arctique`, `Pacifique`],
        correct: 3,
        hint: `Il couvre plus de la moitié de la surface des océans.`,
        explanation: `Le Pacifique est le plus grand et le plus profond des océans (165 millions km²). Il représente 46 % de la surface en eau de la Terre. C'est lui qui sépare l'Asie des Amériques.`,
      },
      {
        q: `Capitale de la France ?`,
        options: [`Lyon`, `Marseille`, `Paris`, `Bordeaux`],
        correct: 2,
        hint: `C'est aussi la plus grande ville de France, connue pour la Tour Eiffel.`,
        explanation: `Paris est la capitale et la plus grande ville de France (~2,1 millions d'habitants dans la ville, ~12 millions dans la région parisienne). Lyon est la 2ᵉ plus grande ville.`,
      },
      {
        q: `Désert le plus chaud ?`,
        options: [`Gobi`, `Sahara`, `Atacama`, `Sonoran`],
        correct: 1,
        hint: `Il couvre une grande partie de l'Afrique du Nord.`,
        explanation: `Le Sahara est le plus grand désert chaud du monde (9,2 millions km²). Il couvre l'Afrique du Nord. Le Gobi est froid (Asie centrale), l'Atacama est le plus sec (Amérique du Sud).`,
      },
      {
        q: `Plus long fleuve du monde ?`,
        options: [`Mississippi`, `Nil`, `Amazone`, `Yangtze`],
        correct: 1,
        hint: `Il traverse l'Afrique du nord au sud, passant par l'Égypte.`,
        explanation: `Le Nil (6 650 km) est généralement considéré comme le plus long fleuve. L'Amazone est le plus grand en volume d'eau. Ce classement est parfois débattu selon la méthode de mesure.`,
      },
      {
        q: `Pays d'où vient Sonic ?`,
        options: [`USA`, `France`, `Japon`, `Corée`],
        correct: 2,
        hint: `Sonic a été créé par SEGA, une entreprise de quel pays ?`,
        explanation: `Sonic the Hedgehog a été créé par SEGA, une entreprise japonaise, en 1991. Le Japon est aussi le pays d'origine de nombreux autres personnages de jeux vidéo (Mario, Pokémon, Zelda).`,
      },
    ],
    // Unit 3 — Québec & Canada
    [
      {
        q: `Plus haute montagne du monde ?`,
        options: [`K2`, `Everest`, `Mont Blanc`, `Kilimandjaro`],
        correct: 1,
        hint: `Elle se trouve dans l'Himalaya, entre le Népal et la Chine.`,
        explanation: `L'Everest (8 849 m) est la plus haute montagne. K2 (8 611 m) est la 2ᵉ. Le Mont Blanc (4 808 m) est le plus haut sommet des Alpes. Le Kilimandjaro (5 895 m) est le plus haut d'Afrique.`,
      },
      {
        q: `Capitale de l'Australie ?`,
        options: [`Sydney`, `Melbourne`, `Canberra`, `Brisbane`],
        correct: 2,
        hint: `Ce n'est pas la plus grande ville. C'est une capitale construite pour réconcilier deux villes rivales.`,
        explanation: `Canberra est la capitale de l'Australie. Elle a été construite en 1913 comme compromis entre Sydney et Melbourne qui se disputaient le statut de capitale. Sydney est la plus grande ville.`,
      },
      {
        q: `La province du Québec est en ?`,
        options: [`Ontario`, `Canada`, `France`, `Acadie`],
        correct: 1,
        hint: `Le Québec est l'une des 10 provinces du pays.`,
        explanation: `Le Québec est une province du Canada. Le Canada est composé de 10 provinces et 3 territoires. Le Québec est la plus grande province par superficie et la 2ᵉ plus peuplée.`,
      },
      {
        q: `Le Saint-Laurent se jette dans ?`,
        options: [`Lac Ontario`, `Mer du Nord`, `Golfe du Saint-Laurent`, `Baie d'Hudson`],
        correct: 2,
        hint: `Suis le fleuve vers l'est jusqu'à l'Atlantique.`,
        explanation: `Le Saint-Laurent se jette dans le Golfe du Saint-Laurent, qui est relié à l'Atlantique. Il prend sa source dans les Grands Lacs (lac Ontario) et parcourt 1 197 km jusqu'à son embouchure.`,
      },
      {
        q: `Continent de l'Équateur ?`,
        options: [`Asie`, `Afrique`, `Amérique du Sud`, `Océanie`],
        correct: 1,
        hint: `La ligne de l'Équateur passe par le milieu de quel continent africain ?`,
        explanation: `L'Équateur passe principalement par l'Afrique (Congo, Kenya, Gabon, Somalie). Il passe aussi par l'Amérique du Sud (Équateur, Brésil) et l'Océanie, mais c'est l'Afrique qui est le plus représentatif.`,
      },
    ],
    // Unit 4 — Population mondiale
    [
      {
        q: `Pays avec le plus de langues officielles ?`,
        options: [`Canada`, `Suisse`, `Bolivie`, `Inde`],
        correct: 3,
        hint: `Ce pays d'Asie du Sud reconnaît des dizaines de langues régionales.`,
        explanation: `L'Inde reconnaît 22 langues officielles au niveau national. La Bolivie en a 37 constitutionnellement. Le Canada en a 2 (français et anglais), la Suisse en a 4.`,
      },
      {
        q: `Le tropique du Cancer passe par ?`,
        options: [`Canada`, `Mexique`, `Brésil`, `Argentine`],
        correct: 1,
        hint: `Le tropique du Cancer est dans l'hémisphère Nord, à 23,5° de latitude.`,
        explanation: `Le tropique du Cancer passe par le Mexique (et aussi par l'Inde, la Chine, l'Égypte, le Sahara). Le Brésil et l'Argentine sont dans l'hémisphère Sud (tropique du Capricorne ou plus bas).`,
      },
      {
        q: `Capitale du Mexique ?`,
        options: [`Guadalajara`, `Monterrey`, `Mexico`, `Cancún`],
        correct: 2,
        hint: `La capitale porte le même nom que le pays.`,
        explanation: `Mexico (ville de Mexico) est la capitale et la plus grande ville du Mexique, avec plus de 20 millions d'habitants dans son agglomération. C'est l'une des plus grandes métropoles du monde.`,
      },
      {
        q: `Plus grand pays du monde par superficie ?`,
        options: [`Canada`, `USA`, `Russie`, `Chine`],
        correct: 2,
        hint: `Ce pays s'étend de l'Europe à l'Asie du Pacifique.`,
        explanation: `La Russie est le plus grand pays (17,1 millions km²), devant le Canada (10 millions km²) et les USA (9,8 millions km²). La Russie couvre 11 fuseaux horaires.`,
      },
      {
        q: `Langue officielle du Brésil ?`,
        options: [`espagnol`, `français`, `portugais`, `anglais`],
        correct: 2,
        hint: `Le Brésil a été colonisé par quel pays européen ?`,
        explanation: `Le portugais est la langue officielle du Brésil, ancienne colonie du Portugal. Tous les autres pays d'Amérique du Sud parlent espagnol (sauf la Guyane française). C'est une erreur fréquente de croire que le Brésil parle espagnol.`,
      },
    ],
  ],

  histoire: [
    // Unit 1 — Nouvelle-France
    [
      {
        q: `Première nation à se poser sur la Lune ?`,
        options: [`URSS`, `France`, `USA`, `Chine`],
        correct: 2,
        hint: `Apollo 11, juillet 1969. Neil Armstrong a dit : "un grand pas pour l'humanité".`,
        explanation: `Les États-Unis ont envoyé les premiers astronautes sur la Lune le 21 juillet 1969 (mission Apollo 11). Neil Armstrong et Buzz Aldrin ont marché sur la Lune. C'était pendant la Guerre froide contre l'URSS.`,
      },
      {
        q: `Confédération canadienne : quelle année ?`,
        options: [`1837`, `1867`, `1900`, `1759`],
        correct: 1,
        hint: `C'est l'année de naissance officielle du Canada comme pays.`,
        explanation: `Le Canada est né comme pays confédéré le 1ᵉʳ juillet 1867, avec l'Acte de l'Amérique du Nord britannique. Les premières provinces étaient l'Ontario, le Québec, le Nouveau-Brunswick et la Nouvelle-Écosse.`,
      },
      {
        q: `Qui était Champlain ?`,
        options: [`roi de France`, `explorateur`, `guerrier`, `commerçant`],
        correct: 1,
        hint: `Il a fondé la ville de Québec en 1608.`,
        explanation: `Samuel de Champlain était un explorateur et cartographe français. Il a fondé Québec en 1608 et est considéré comme le "père de la Nouvelle-France". Il a dressé des cartes précises de l'Amérique du Nord.`,
      },
      {
        q: `Qui a 'découvert' l'Amérique selon les Européens ?`,
        options: [`Magellan`, `Colomb`, `Vespucci`, `Cartier`],
        correct: 1,
        hint: `Il est arrivé en 1492, mandaté par l'Espagne.`,
        explanation: `Christophe Colomb est crédité de la "découverte" de l'Amérique en 1492 (en réalité, des peuples autochtones y vivaient depuis des millénaires). Il cherchait une route vers l'Asie et a atterri aux Antilles.`,
      },
      {
        q: `La Nouvelle-France est devenue quoi ?`,
        options: [`Mexique`, `Ontario`, `Québec/Canada`, `Acadie`],
        correct: 2,
        hint: `Après la conquête britannique de 1760, la colonie française est devenue…`,
        explanation: `La Nouvelle-France, après la Conquête britannique (1760-1763, Traité de Paris), est devenue la Province of Quebec, puis a évolué pour former le Québec et le Canada d'aujourd'hui.`,
      },
    ],
    // Unit 2 — Canada Confédéré
    [
      {
        q: `Première guerre mondiale : quelle année de début ?`,
        options: [`1904`, `1914`, `1939`, `1918`],
        correct: 1,
        hint: `L'assassinat de l'archiduc François-Ferdinand à Sarajevo a tout déclenché.`,
        explanation: `La Première Guerre mondiale a commencé en 1914 et s'est terminée en 1918. Elle a opposé les Alliés (France, Royaume-Uni, Russie, Canada…) aux Empires centraux (Allemagne, Autriche-Hongrie).`,
      },
      {
        q: `Qui a inventé l'imprimerie ?`,
        options: [`Newton`, `Gutenberg`, `Edison`, `Da Vinci`],
        correct: 1,
        hint: `Il vivait en Allemagne au 15ᵉ siècle.`,
        explanation: `Johannes Gutenberg a inventé la presse à imprimer (avec caractères mobiles) vers 1450. Cela a révolutionné la diffusion du savoir en Europe. Newton = physique, Edison = ampoule, Da Vinci = art/ingénierie.`,
      },
      {
        q: `La Révolution française : quelle année ?`,
        options: [`1776`, `1789`, `1800`, `1815`],
        correct: 1,
        hint: `La prise de la Bastille est un événement symbolique de cette année.`,
        explanation: `La Révolution française a débuté en 1789 avec la prise de la Bastille le 14 juillet. 1776 = Déclaration d'indépendance américaine, 1815 = défaite de Napoléon à Waterloo.`,
      },
      {
        q: `Quel événement a commencé la 2ᵉ guerre mondiale ?`,
        options: [`Hiroshima`, `Invasion de la Pologne`, `Pearl Harbor`, `D-Day`],
        correct: 1,
        hint: `C'était en septembre 1939, en Europe centrale.`,
        explanation: `L'Allemagne nazie a envahi la Pologne le 1er septembre 1939, ce qui a poussé la France et le Royaume-Uni à déclarer la guerre. Pearl Harbor (1941) a fait entrer les USA dans la guerre, mais n'est pas l'événement déclencheur.`,
      },
      {
        q: `Qui était René Lévesque ?`,
        options: [`Premier ministre du Canada`, `Premier ministre du Québec`, `Explorateur`, `Poète`],
        correct: 1,
        hint: `Il a fondé le Parti Québécois et dirigé le Québec dans les années 1970-80.`,
        explanation: `René Lévesque était premier ministre du Québec (1976–1985) et fondateur du Parti Québécois. Il a tenu le premier référendum sur la souveraineté du Québec en 1980. C'est une figure majeure de l'histoire québécoise.`,
      },
    ],
    // Unit 3 — Monde moderne
    [
      {
        q: `Copernic a découvert que la Terre tourne autour de ?`,
        options: [`la Lune`, `Mars`, `le Soleil`, `Saturne`],
        correct: 2,
        hint: `Avant lui, on croyait que la Terre était au centre de l'univers.`,
        explanation: `Nicolas Copernic a proposé le modèle héliocentrique au 16ᵉ siècle : la Terre tourne autour du Soleil, pas l'inverse. C'était révolutionnaire ! Galilée a ensuite confirmé cette théorie.`,
      },
      {
        q: `La Charte des droits a été adoptée au Canada en ?`,
        options: [`1967`, `1982`, `1995`, `2000`],
        correct: 1,
        hint: `Pierre Elliott Trudeau (père) en était le champion.`,
        explanation: `La Charte canadienne des droits et libertés a été adoptée en 1982, lors du rapatriement de la Constitution. Elle garantit les droits fondamentaux comme la liberté d'expression, d'assemblée et d'égalité.`,
      },
      {
        q: `Quel peuple habitait l'Amérique avant les Européens ?`,
        options: [`Romains`, `Autochtones`, `Vikings`, `Anglais`],
        correct: 1,
        hint: `Ces peuples vivent sur ce continent depuis des millénaires.`,
        explanation: `Les peuples autochtones (Premières Nations, Inuits, Métis) habitaient les Amériques bien avant l'arrivée des Européens (10 000 ans+). Les Vikings sont venus brièvement vers l'an 1000, mais les autochtones étaient là bien avant.`,
      },
      {
        q: `Première femme dans l'espace ?`,
        options: [`Valentina Terechkova`, `Sally Ride`, `Christa McAuliffe`, `Judith Resnik`],
        correct: 0,
        hint: `C'était en 1963, avant même les premiers pas sur la Lune.`,
        explanation: `Valentina Terechkova (URSS) est la première femme à avoir voyagé dans l'espace, en 1963 à bord de Vostok 6. Sally Ride était la première Américaine (1983).`,
      },
      {
        q: `Événement d'octobre 1970 au Québec ?`,
        options: [`Expo 67`, `Référendum`, `Crise d'octobre`, `Jeux olympiques`],
        correct: 2,
        hint: `Le FLQ (Front de libération du Québec) a kidnappé des personnalités politiques.`,
        explanation: `La Crise d'octobre 1970 : le FLQ (groupe felquiste) a kidnappé le ministre Pierre Laporte (retrouvé mort) et l'attaché diplomatique James Cross. Le Premier ministre Trudeau a invoqué la Loi sur les mesures de guerre.`,
      },
    ],
    // Unit 4 — Époque contemporaine
    [
      {
        q: `La bataille des Plaines d'Abraham, quelle année ?`,
        options: [`1608`, `1759`, `1812`, `1867`],
        correct: 1,
        hint: `C'est la bataille qui a scellé la fin de la Nouvelle-France.`,
        explanation: `La bataille des Plaines d'Abraham eut lieu en 1759. Les Britanniques (Wolfe) ont vaincu les Français (Montcalm) à Québec. Cela a mené à la capitulation de la Nouvelle-France en 1760.`,
      },
      {
        q: `Qui a fondé Montréal ?`,
        options: [`Champlain`, `Maisonneuve`, `Cartier`, `Frontenac`],
        correct: 1,
        hint: `Il a fondé Ville-Marie en 1642, qui est devenue Montréal.`,
        explanation: `Paul Chomedey de Maisonneuve a fondé Ville-Marie (future Montréal) le 17 mai 1642 avec Jeanne Mance. Champlain a fondé Québec en 1608. Cartier a exploré le Saint-Laurent en 1534-1535.`,
      },
      {
        q: `Les Vikings ont-ils visité l'Amérique avant Colomb ?`,
        options: [`Vrai`, `Faux`],
        correct: 0,
        hint: `Des vestiges archéologiques ont été trouvés à L'Anse aux Meadows, à Terre-Neuve.`,
        explanation: `Vrai. Les Vikings (notamment Leif Erikson) ont atteint l'Amérique du Nord vers l'an 1000, soit ~500 ans avant Colomb. Le site de L'Anse aux Meadows à Terre-Neuve confirme leur présence.`,
      },
      {
        q: `Quel mouvement a lutté contre l'apartheid ?`,
        options: [`Communisme`, `Suffragettes`, `ANC`, `LGBTQ+`],
        correct: 2,
        hint: `Nelson Mandela en était le leader le plus célèbre.`,
        explanation: `L'ANC (African National Congress) a mené la lutte contre l'apartheid (ségrégation raciale) en Afrique du Sud. Nelson Mandela, emprisonné 27 ans, en est devenu le symbole mondial et le premier président noir en 1994.`,
      },
      {
        q: `Internet a été inventé dans les années ?`,
        options: [`1960-70`, `1980`, `1990`, `2000`],
        correct: 0,
        hint: `ARPANET, le précurseur d'Internet, a été créé pour des besoins militaires américains.`,
        explanation: `Les bases d'Internet (ARPANET) ont été posées à la fin des années 1960 par le département de la Défense américain. Le Web (navigation en ligne) a été inventé en 1989-1991 par Tim Berners-Lee.`,
      },
    ],
  ],
};

// ─── Result tracking ───────────────────────────────────────────────────────────
interface QuestionResult {
  question: QuizQuestion;
  chosen: number;
  correct: boolean;
}

// ─── Component ─────────────────────────────────────────────────────────────────
export function Phase2() {
  const { state, setState, addNotification } = useContext(AppContext);

  const [activeSubject, setActiveSubject] = useState<Subject>('maths');
  const [activeUnit, setActiveUnit] = useState<number | null>(null);
  const [quizActive, setQuizActive] = useState(false);

  // Per-question state
  const [quizIndex, setQuizIndex] = useState(0);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // End screen
  const [quizDone, setQuizDone] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const [showPomodoro, setShowPomodoro] = useState(false);

  const subjects = Object.keys(subjectConfig) as Subject[];

  function startQuiz(unitIndex: number) {
    setActiveUnit(unitIndex);
    setQuizActive(true);
    setQuizIndex(0);
    setResults([]);
    setQuizDone(false);
    setReviewMode(false);
    setSelectedAnswer(null);
    setShowExplanation(false);
  }

  function handleAnswer(idx: number) {
    if (selectedAnswer !== null) return;
    const questions = quizData[activeSubject][activeUnit!];
    const q = questions[quizIndex];
    const correct = idx === q.correct;
    setSelectedAnswer(idx);
    setShowExplanation(true);
    setResults((r) => [...r, { question: q, chosen: idx, correct }]);
  }

  function handleNext() {
    const questions = quizData[activeSubject][activeUnit!];
    if (quizIndex < questions.length - 1) {
      setQuizIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      // Quiz finished
      setQuizDone(true);
      const finalResults = results; // already updated in handleAnswer
      const score = finalResults.filter((r) => r.correct).length;
      const actId = `quiz_${activeSubject}_${activeUnit}`;
      let rings = 5;
      if (score === 5) rings = 25;
      else if (score === 4) rings = 20;
      else if (score === 3) rings = 15;
      const newState = addRings(
        { ...state, completedActivities: [...state.completedActivities.filter((a) => a !== actId), actId] },
        rings,
      );
      setState(newState);
      addNotification(`+${rings} Rings 💍 — Score : ${score}/5`, 'rings');
    }
  }

  const conf = subjectConfig[activeSubject];
  const questions = quizActive && activeUnit !== null ? quizData[activeSubject][activeUnit] : [];
  const currentQ = questions[quizIndex];
  const score = results.filter((r) => r.correct).length;

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '1rem 1rem 2rem' }}>

      {/* Header */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div style={{ fontWeight: 900, fontSize: '1.3rem', color: 'var(--text-primary)' }}>📚 Académique</div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Programme CSSDM — Secondaire 1</div>
      </div>

      {/* Subject tabs */}
      <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--bg-border)', marginBottom: '1.25rem', overflowX: 'auto' }}>
        {subjects.map((s) => {
          const c = subjectConfig[s];
          return (
            <button
              key={s}
              onClick={() => { setActiveSubject(s); setQuizActive(false); setActiveUnit(null); }}
              style={{
                padding: '0.6rem 0.8rem',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                color: activeSubject === s ? c.color : 'var(--text-muted)',
                borderBottom: activeSubject === s ? `2px solid ${c.color}` : '2px solid transparent',
                fontWeight: activeSubject === s ? 700 : 400,
                whiteSpace: 'nowrap',
                fontFamily: 'inherit',
                fontSize: '0.82rem',
              }}
            >
              {c.icon} {c.label}
            </button>
          );
        })}
      </div>

      {/* ── Unit list ──────────────────────────────────────────────────────────── */}
      {!quizActive && (
        <div>
          {subjectUnits[activeSubject].map((unit, i) => {
            const actId = `quiz_${activeSubject}_${i}`;
            const done = state.completedActivities.includes(actId);
            return (
              <div
                key={i}
                style={{
                  background: 'var(--bg-card)',
                  border: `1px solid ${done ? conf.color + '60' : 'var(--bg-border)'}`,
                  borderRadius: '10px',
                  padding: '1rem',
                  marginBottom: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                      Unité {i + 1} — {unit}
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.2rem' }}>
                      5 questions · avec explications détaillées
                    </div>
                    {done && (
                      <div style={{ color: conf.color, fontSize: '0.8rem', fontWeight: 600, marginTop: '0.25rem' }}>
                        ✓ Déjà pratiqué — tu peux recommencer
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => startQuiz(i)}
                    style={{
                      background: done ? 'transparent' : conf.color,
                      color: done ? conf.color : '#000',
                      border: `1px solid ${conf.color}`,
                      borderRadius: '8px',
                      padding: '0.45rem 0.9rem',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {done ? '↺ Refaire' : '▶ Commencer'}
                  </button>
                </div>
              </div>
            );
          })}

          {/* Pomodoro */}
          <button
            onClick={() => setShowPomodoro((v) => !v)}
            style={{ width: '100%', marginTop: '0.5rem', background: 'none', border: '1px solid var(--bg-border)', borderRadius: '8px', padding: '0.6rem', color: 'var(--text-muted)', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.85rem' }}
          >
            ⏱️ {showPomodoro ? 'Masquer' : 'Afficher'} la minuterie Pomodoro
          </button>
          {showPomodoro && (
            <div style={{ marginTop: '1rem' }}>
              <PomodoroTimer
                onComplete={(rings) => {
                  const newState = addRings({ ...state, todayPomodoros: state.todayPomodoros + 1 }, rings);
                  setState(newState);
                  addNotification(`+${rings} Rings 💍 — Mi-temps terminée!`, 'rings');
                }}
                todayPomodoros={state.todayPomodoros}
              />
            </div>
          )}
        </div>
      )}

      {/* ── Active quiz ─────────────────────────────────────────────────────────── */}
      {quizActive && !quizDone && currentQ && (
        <div>
          {/* Back + progress */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <button
              onClick={() => setQuizActive(false)}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.85rem' }}
            >
              ← Retour
            </button>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              {subjectUnits[activeSubject][activeUnit!]}
            </div>
            <div style={{ color: conf.color, fontWeight: 700, fontSize: '0.85rem' }}>
              {quizIndex + 1} / {questions.length}
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ height: '4px', background: 'var(--bg-border)', borderRadius: '2px', marginBottom: '1.25rem' }}>
            <div style={{ height: '100%', width: `${(quizIndex / questions.length) * 100}%`, background: conf.color, borderRadius: '2px', transition: 'width 0.3s' }} />
          </div>

          {/* Question */}
          <div style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.25rem', lineHeight: 1.4 }}>
            {currentQ.q}
          </div>

          {/* Hint (always visible) */}
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--bg-border)', borderRadius: '8px', padding: '0.65rem 0.9rem', marginBottom: '1rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            💡 <em>{currentQ.hint}</em>
          </div>

          {/* Answer options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
            {currentQ.options.map((opt, i) => {
              let bg = 'var(--bg-card)';
              let border = '1px solid var(--bg-border)';
              let color = 'var(--text-primary)';
              let icon = '';

              if (selectedAnswer !== null) {
                if (i === currentQ.correct) {
                  bg = 'rgba(0,255,136,0.1)';
                  border = '1px solid #00ff88';
                  color = '#00ff88';
                  icon = ' ✓';
                } else if (i === selectedAnswer) {
                  bg = 'rgba(255,107,107,0.1)';
                  border = '1px solid #ff6b6b';
                  color = '#ff6b6b';
                  icon = ' ✗';
                }
              }

              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  style={{
                    background: bg,
                    border,
                    borderRadius: '8px',
                    padding: '0.75rem 1rem',
                    color,
                    textAlign: 'left',
                    cursor: selectedAnswer !== null ? 'default' : 'pointer',
                    fontFamily: 'inherit',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s',
                  }}
                >
                  {opt}{icon}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--bg-border)', borderRadius: '8px', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.85rem', lineHeight: 1.5 }}>
              <div style={{ fontWeight: 700, marginBottom: '0.3rem', color: conf.color }}>💬 Explication</div>
              {currentQ.explanation}
            </div>
          )}

          {showExplanation && (
            <button
              onClick={handleNext}
              style={{
                width: '100%',
                background: conf.color,
                color: '#000',
                border: 'none',
                borderRadius: '8px',
                padding: '0.75rem',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {quizIndex < questions.length - 1 ? 'Question suivante →' : 'Voir les résultats →'}
            </button>
          )}
        </div>
      )}

      {/* ── Quiz done ────────────────────────────────────────────────────────────── */}
      {quizDone && !reviewMode && (
        <div style={{ textAlign: 'center', padding: '1rem 0' }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
            {score === 5 ? '🏆' : score >= 3 ? '⭐' : '💪'}
          </div>
          <div style={{ fontWeight: 900, fontSize: '1.4rem', marginBottom: '0.25rem' }}>
            {score} / 5
          </div>
          <div style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            {score === 5 ? 'Parfait ! Maîtrise totale !' : score >= 3 ? 'Bien joué !' : 'Continue de pratiquer !'}
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => setReviewMode(true)}
              style={{ background: 'none', border: `1px solid ${conf.color}`, color: conf.color, borderRadius: '8px', padding: '0.6rem 1.2rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
            >
              📋 Revoir les réponses
            </button>
            <button
              onClick={() => startQuiz(activeUnit!)}
              style={{ background: conf.color, color: '#000', border: 'none', borderRadius: '8px', padding: '0.6rem 1.2rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
            >
              ↺ Recommencer
            </button>
            <button
              onClick={() => setQuizActive(false)}
              style={{ background: 'none', border: '1px solid var(--bg-border)', color: 'var(--text-muted)', borderRadius: '8px', padding: '0.6rem 1.2rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
            >
              ← Unités
            </button>
          </div>
        </div>
      )}

      {/* ── Review mode ──────────────────────────────────────────────────────────── */}
      {quizDone && reviewMode && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ fontWeight: 700 }}>Révision — {score}/5</div>
            <button onClick={() => setReviewMode(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontFamily: 'inherit' }}>✕ Fermer</button>
          </div>
          {results.map((r, idx) => (
            <div
              key={idx}
              style={{
                background: 'var(--bg-card)',
                border: `1px solid ${r.correct ? '#00ff8840' : '#ff6b6b40'}`,
                borderRadius: '10px',
                padding: '0.9rem',
                marginBottom: '0.75rem',
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: '0.4rem', fontSize: '0.9rem' }}>{r.question.q}</div>
              <div style={{ fontSize: '0.82rem', color: r.correct ? '#00ff88' : '#ff6b6b', marginBottom: '0.3rem' }}>
                {r.correct ? '✓' : '✗'} Ta réponse : {r.question.options[r.chosen]}
              </div>
              {!r.correct && (
                <div style={{ fontSize: '0.82rem', color: '#00ff88', marginBottom: '0.3rem' }}>
                  ✓ Bonne réponse : {r.question.options[r.question.correct]}
                </div>
              )}
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.4rem', lineHeight: 1.4 }}>
                {r.question.explanation}
              </div>
            </div>
          ))}
          <button
            onClick={() => setReviewMode(false)}
            style={{ width: '100%', background: 'none', border: '1px solid var(--bg-border)', color: 'var(--text-muted)', borderRadius: '8px', padding: '0.6rem', cursor: 'pointer', fontFamily: 'inherit' }}
          >
            ← Retour aux résultats
          </button>
        </div>
      )}
    </div>
  );
}
