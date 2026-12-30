# Conception — Coach Bac Maths Terminale Générale (Annales Annales)

**Date :** 2026-12-27
**Statut :** Prêt pour validation enseignant (relecture technique effectuée)
**Projet :** Application web adaptative d'entraînement, de correction (en ligne + photo papier) et de suivi statistique personnalisé basée exclusivement sur les annales du Bac Terminale Générale (Annales).

---

## 1. Intention et pourquoi

Les sujets du Baccalauréat de Spécialité Mathématiques en Terminale Générale reposent sur un socle fini et très récurrent d'archétypes méthodologiques (par exemple : montrer qu'une suite auxiliaire est géométrique puis en déduire l'expression en fonction de `n` et la limite ; ou les trois grands classiques de la récurrence : égalité directe, inégalité depuis la relation de récurrence, inégalité/monotonie en passant par la fonction `f` associée).

Les annales officielles et leurs corrigés sont disponibles gratuitement sur le site de l'Annales (`https://www.generic.fr/Annales-Terminale-Generale`) aux formats PDF et LaTeX (`.tex`), mais classés uniquement par session et par centre d'examen.

L'objectif de cette application est de transformer ces annales officielles en un **coach d'entraînement adaptatif pour une classe de Terminale Générale** :
- Les élèves s'entraînent exclusivement sur de **vrais exercices du Bac** (en mode guidé pas à pas ou en mode Bac blanc copie entière).
- Ils peuvent répondre **en ligne** ou **sur papier** (en photographiant leur copie), et reçoivent une **correction immédiate calée sur le corrigé Annales et les attendus rédactionnels du Bac**.
- Chaque réponse met à jour une **carte de maîtrise fine par archétype** et un **diagnostic des erreurs récurrentes**, déclenchant automatiquement des exercices de remédiation ciblés.
- L'enseignant dispose d'un **suivi personnalisé précis** de chaque élève et de sa classe, peut assigner des séries ciblées et retoucher toute correction de l'IA.

---

## 2. Objectifs, hors-périmètre et anti-objectifs

### Objectifs
1. **100 % Annales Annales :** Tous les exercices et questions proviennent exclusivement des annales officielles de Terminale Générale (Annales), avec conservation de la source exacte (*Année, Centre, Jour, Exercice, lien Annales*).
2. **Double organisation (Sujets complets + Archétypes) :** Gérer les exercices complets chaînés (questions 1 à 5 dépendantes) tout en indexant chaque question ou bloc de sous-questions sur une taxonomie précise d'archétypes du programme de Terminale Spé.
3. **Double mode d'entraînement :**
   - *Mode Pas à pas* : question/bloc par question/bloc, indices graduels optionnels, gabarits de rédaction optionnels, correction immédiate avant de passer à la suite (avec résultats admis si besoin, comme au Bac).
   - *Mode Bac blanc* : exercice complet avec chrono informatif, aucune aide, envoi d'une copie entière (texte ou 1 à 4 pages photo), note type Bac ventilée par question et par archétype.
4. **Double modalité de réponse :**
   - *En ligne* : éditeur mathématique accessible à un lycéen (barre de symboles rapides + aperçu mathématique KaTeX en direct, sans exiger de connaître LaTeX).
   - *Sur papier* : prise de photo directe sur téléphone, import d'image, et **pont QR code PC → téléphone** pour envoyer instantanément une photo prise au smartphone dans une session ouverte sur ordinateur.
5. **Correction IA immédiate + droit de retouche prof :** L'élève reçoit son bilan détaillé dès le traitement terminé ; l'enseignant accède à toutes les copies (texte et photos), peut ajuster la note, corriger un critère ou ajouter un commentaire visible par l'élève.
6. **Remédiation adaptative & révision espacée :** Tout archétype échoué dans un exercice alimente automatiquement la file « À retravailler » de l'élève avec d'autres questions Annales distinctes du même archétype, puis planifie un rappel espacé après réussite.
7. **Suivi personnalisé & statistiques précises :** Profil individuel complet (score Bac estimé /20, maîtrise par thème et par archétype, erreurs rédactionnelles récurrentes, régularité, courbe de progression) et tableau de bord classe (matrice *Élèves × Archétypes*, top erreurs classe, suivi des devoirs assignés).
8. **Studio d'import Annales `.tex` (Prof) :** Permettre à l'enseignant d'importer des sujets complets + corrigés `.tex` Annales (contenant les 4 exercices du sujet), sélectionner les exercices à intégrer, les découper/pré-étiqueter par archétypes avec assistance IA et les valider avant publication.

### Hors-périmètre (Non-goals pour la V1)
- **Aucun exercice synthétique inventé par l'IA** : la banque est strictement composée d'annales Annales.
- **Autres niveaux scolaires** (Seconde, Première, Maths Expertes, Maths Complémentaires) : hors V1.
- **Plateforme SaaS ouverte / commerciale / paiements** : déploiement dédié à un enseignant ou son équipe fermée (sur invitation), usage strictement pédagogique et non commercial.
- **Import direct de sujets complets `.pdf` par OCR** : reporté en V2 (la V1 traite les sources `.tex` officielles Annales + import manuel d'image si une figure TikZ/PSTricks est complexe).
- **Mode « devoir bloqué en attente de validation prof avant publication »** : écarté au profit de la correction immédiate + retouche prof.
- **Connecteurs ENT / Pronote / GAR** : hors V1 (export CSV des statistiques et notes suffisant).

### Anti-objectifs (ce qui ferait échouer le produit)
- Une correction IA vague (« Bien essayé, revois le cours ») qui ne vérifie pas les **étapes rédactionnelles exigées au Bac** (initialisation, quantification de l'hypothèse de récurrence, continuité + stricte monotonie pour le TVI, justification de la raison constante pour une suite géométrique, etc.).
- Une interface de saisie mathématique en ligne qui force un élève de Terminale à taper du code LaTeX brut.
- Un parcours photo malcommode depuis un ordinateur (sans pont QR code mobile) ou incapable de traiter une copie manuscrite multi-pages en mode Bac blanc.
- Des comptes élèves demandant une adresse email personnelle et un mot de passe complexe.
- Une saturation/erreur lors d'un envoi simultané par une classe entière de 30–35 élèves.
- Des formules mathématiques cassées à l'affichage suite à des macros LaTeX spécifiques de l'Annales non converties (`\np{}`, `\vect{}`, `\e`, `tabular`, etc.).

---

## 3. Contraintes

- **Respect des conditions Annales :** Usage pédagogique non commercial uniquement ; intégrité des énoncés ; attribution visible (*« Source : Annales — Annales Terminale Générale »* + lien vers le sujet/portail Annales) sur chaque exercice.
- **RGPD & données élèves (lycée) :**
  - Aucune collecte d'adresse email personnelle ni de données sensibles pour les élèves (`Code classe + Identifiant/Prénom + PIN à 4 chiffres` générés par l'enseignant).
  - Base de données et stockage hébergés en **Union Européenne** (Supabase région EU).
  - Photos de copies stockées en bucket privé avec accès strictement isolé (élève propriétaire + enseignant de sa classe via URL signées temporaires).
  - Option d'export et de purge complète d'une classe en fin d'année scolaire.
  - **Fournisseur IA zéro entraînement :** utilisation d'une offre API payante garantissant l'absence d'entraînement sur les copies élèves (Gemini API payante ou Vertex AI région Europe / Mistral EU via une couche d'abstraction provider côté serveur).
- **Résilience & charge classe :**
  - Pipeline de correction **asynchrone avec file d'attente** (`pending → processing → graded | unreadable | error`) et suivi temps réel/polling côté interface, afin de supporter sans timeout ni perte de copie un pic de 30–35 élèves soumettant en simultané en salle de classe.
  - Garde-fous anti-abus (limite de soumissions par heure/élève configurable par le prof) et compression/redimensionnement raisonnable des photos côté client avant upload.
- **Fiabilité & honnêteté de l'OCR / correction IA :**
  - Le modèle IA reçoit systématiquement : (1) l'énoncé et les résultats admis des questions antérieures, (2) le corrigé officiel Annales, (3) la grille de critères et codes d'erreurs de l'archétype.
  - Sortie JSON strictement typée incluant la **transcription lue de la copie manuscrite** (affichée à l'élève pour transparence) et un indice de lisibilité. Si une photo est illisible, l'état passe à `unreadable` et l'appli demande une photo plus nette sans pénaliser la maîtrise ni bloquer une tentative unique de devoir.

---

## 4. Approches envisagées et choix retenu

Trois approches produit ont été comparées :

1. **Option 1 — Atelier d'entraînement autonome (sans comptes)**
   - *Principe :* Site ouvert par archétypes, progression locale dans le navigateur, pas d'espace enseignant.
   - *Compromis :* Mise en ligne rapide et zéro gestion de comptes, mais aucun suivi de classe ni statistiques prof.
2. **Option 2 — Plateforme Classe « Prof + Élèves » (fiches par archétypes + devoirs + suivi)**
   - *Principe :* Espace prof, classes par code, devoirs ciblés et tableau de bord par archétype.
   - *Compromis :* Bon équilibre simplicité/suivi, mais axé sur des questions isolées sans gestion native des sujets complets chaînés ni remédiation adaptative automatique.
3. **Option 3 — Coach Adaptatif « Annales Complètes » avec suivi personnalisé et statistiques précises *(CHOISIE)***
   - *Principe :* Exercices complets chaînés du Bac (pas à pas et Bac blanc copie entière) + ciblage par archétypes, carte de maîtrise individuelle, diagnostic des erreurs récurrentes, remédiation adaptative + révision espacée, et statistiques précises élève + classe.
   - *Pourquoi retenue :* Choix explicite de l'enseignant pour obtenir un véritable suivi personnalisé de chaque élève et des statistiques fines sur ses acquis et blocages tout au long de l'année.

---

## 5. Décisions validées avec l'enseignant

- **Approche retenue :** Option 3 (Coach Adaptatif complet avec suivi personnalisé et statistiques précises).
- **Modes d'exercice :** Double mode — *Entraînement pas à pas* et *Mode Bac blanc* (copie entière).
- **Modalités de réponse :** Double saisie — *En ligne* et *Sur papier par photo* (multi-pages en Bac blanc + pont QR code PC → téléphone).
- **Politique de correction :** *Correction IA immédiate + droit de retouche prof* (sans mise en attente préalable).
- **Source exclusive :** Annales Terminale Générale Annales, organisées par archétypes récurrents du Bac.

---

## 6. Conception détaillée (incluant nos arbitrages par défaut)

*Les arbitrages marqués **[Arbitrage proposé]** ont été tranchés pour lever toute ambiguïté technique et sont soumis à vérification de l'enseignant lors de la validation de ce document.*

### 6.1 Modèle d'exercices chaînés et de blocs méthodologiques **[Arbitrage proposé]**

Pour concilier les **exercices complets chaînés du Bac** et l'**entraînement ciblé / la remédiation par archétype** :
- Chaque exercice Annales comporte un **contexte général** (`exercise_context` : énoncé introductif, définitions de suites/fonctions, figures associées) et une séquence ordonnée d'**unités évaluables** (`exercise_units`).
- **Blocs multi-sous-questions :** une unité évaluable peut correspondre soit à une question atomique (ex. `2.b` — Récurrence Type 3), soit regrouper **2 à 4 sous-questions consécutives indissociables** d'un même archétype (ex. `3.a + 3.b + 3.c` : montrer que `(vₙ)` est géométrique → exprimer `vₙ` en fonction de `n` → en déduire `uₙ` → limite), tout en affichant chaque sous-question clairement numérotée.
- **Autonomie en mode ciblé (`admitted_prerequisites`) :** chaque unité porte un bloc explicite *« Contexte et résultats admis des questions précédentes »* renseigné lors de l'import. Ainsi, lorsqu'un élève travaille un archétype en mode ciblé, en remédiation automatique ou dans un devoir par archétype, il résout **uniquement l'unité ciblée** avec tous les résultats admis affichés proprement au-dessus (sans devoir refaire les questions 1 à 2a de l'exercice parent).
- **Immutabilité pour l'historique :** si un enseignant modifie une question sur laquelle des élèves ont déjà des tentatives, le système conserve un snapshot des énoncés/barèmes sur les tentatives passées (ou versionne l'unité) afin de ne jamais corrompre les statistiques historiques.

### 6.2 Taxonomie V1 des archétypes (~28 archétypes sur les 4 thèmes) **[Arbitrage proposé]**

Chaque archétype possède : un titre élève clair, un thème parent, un poids de barème type, une **grille de 3 à 5 critères méthodologiques** (dont les critères dits *bloquants*), et des **codes d'erreurs normalisés**. Les 28 grilles complètes sont fournies en données initiales par le constructeur et restent **éditables dans l'espace prof** sans redéploiement.

| Thème (poids Bac) | Archétypes V1 |
|---|---|
| **Suites numériques (25 %)** | 1. Récurrence — Type 1 : Égalité directe (`uₙ = ...`)<br>2. Récurrence — Type 2 : Inégalité / encadrement à partir de la relation de récurrence<br>3. Récurrence — Type 3 : Inégalité / monotonie en passant par la fonction `f` associée<br>4. Suite auxiliaire géométrique (prouver géométrique → `vₙ` → `uₙ` → limite)<br>5. Convergence monotone (croissante majorée / décroissante minorée + équation point fixe)<br>6. Limites par comparaison / théorème des gendarmes<br>7. Recherche de seuil (avec `ln` ou interprétation/complétion d'algorithme Python) |
| **Fonctions & Analyse (35 %)** | 8. Dérivation, étude de variations et limites (`exp`, `ln`, quotients, composées)<br>9. Théorème des Valeurs Intermédiaires (TVI : existence, unicité, encadrement de `α`)<br>10. Convexité, concavité et point d'inflexion (`f''`)<br>11. Équation de tangente et position relative courbe/tangente<br>12. Équations différentielles (`y' = ay + b`, `y' = ay + f` avec condition initiale)<br>13. Recherche de primitive et calcul d'intégrale / aire sous la courbe<br>14. Intégration par parties<br>15. Suite d'intégrales / encadrement d'une intégrale<br>16. Lecture graphique & algorithme (dichotomie / balayage) |
| **Probabilités & Dénombrement (20 %)** | 17. Arbre pondéré, probabilités conditionnelles et probabilités totales<br>18. Formule de Bayes (inverser un conditionnement)<br>19. Loi binomiale (justification des conditions, paramètres `n, p`, calculs, espérance)<br>20. Recherche de seuil sur loi binomiale (inéquation avec `ln`)<br>21. Somme de variables aléatoires, linéarité, Bienaymé-Tchebychev / concentration<br>22. Dénombrement & combinatoire (`k`-uplets, permutations, combinaisons) |
| **Géométrie dans l'espace (20 %)** | 23. Vecteurs, colinéarité, coplanarité et bases de l'espace<br>24. Produit scalaire, orthogonalité (droite/droite, droite/plan) et vecteur normal<br>25. Équation cartésienne d'un plan<br>26. Représentation paramétrique d'une droite et intersection droite/plan<br>27. Projeté orthogonal, distance point-plan et calcul de volume (tétraèdre/pyramide)<br>28. Positions relatives / appartenance / angles ou sections |

*Exemple de grille pour « Récurrence — Type 3 (via fonction `f`) » :*
- Critères : (1) Énoncé clair de `P(n)` ; (2) Initialisation vérifiée au premier rang *[bloquant]* ; (3) Hypothèse de récurrence quantifiée à un rang `k` fixé *[bloquant]* ; (4) Hérédité utilisant explicitement le sens de variation de `f` sur l'intervalle adapté pour passer à `uₖ₊₁ = f(uₖ)` *[bloquant]* ; (5) Conclusion par principe de récurrence.
- Codes d'erreurs : `REC_NO_INIT`, `REC_QUANTIF_ALL_N`, `REC_CONFUSION_PN_UN`, `REC_MISSING_MONOTONY_F`, `REC_NO_CONCLUSION`.

### 6.3 Parcours élève & règles d'exécution

1. **Connexion sans friction :** `Code classe` + identifiant/prénom + `PIN à 4 chiffres` → session sécurisée par cookie HttpOnly signé.
2. **Tableau de bord élève :**
   - File prioritaire **« À retravailler »** (devoirs assignés par le prof + remédiations automatiques + révisions espacées arrivées à échéance).
   - **Carte de maîtrise** des 4 thèmes → dépliable par archétype (jauge %, statut).
   - **Mes points de vigilance :** top 3 des erreurs rédactionnelles récurrentes récentes avec mini-rappel de méthode.
   - **Catalogue :** entrée par **Archétype précis** (unités ciblées) ou par **Exercice complet Annales** (par thème ou session).
3. **Écran d'exercice (Double mode) :**
   - **Mode Pas à pas :** contexte + unité courante + aides progressives optionnelles (*Indice méthode* → *Structure attendue*). Saisie en ligne (barre de symboles + KaTeX temps réel) ou photo (caméra mobile / import / **QR code PC → téléphone** valable 10 min à usage unique). Retour immédiat après passage en file IA : transcription lue, validation critère par critère, score, erreurs détectées, conseil, accès au corrigé officiel Annales.
   - **Mode Bac blanc :** exercice complet, barème total (ex. 5 pts), **chronomètre informatif** **[Arbitrage proposé]** (indique le temps écoulé vs temps conseillé sans verrouiller la soumission), aucune aide, envoi texte structuré ou **1 à 4 photos de pages manuscrites** (y compris via pont QR code). Bilan global type Bac ventilé question par question + mise à jour des archétypes + ajout automatique en remédiation.
   - **Règles des devoirs assignés (DM) :** **[Arbitrage proposé]** 1 soumission officielle par élève par défaut (ré-envoi libre si une photo est marquée `unreadable`, ou réouverture par le prof) ; échéance souple par défaut (**envois tardifs acceptés avec badge « En retard »**, option « Bloquer après échéance » configurable par devoir). En entraînement libre et Bac blanc libre : tentatives illimitées.

### 6.4 Moteur de maîtrise, remédiation et statistiques **[Arbitrage proposé]**

- **Score de maîtrise par archétype (0 à 100) :**
  - Moyenne pondérée exponentiellement récente sur les tentatives de l'élève.
  - Pondération qualitative : *Bac blanc* (×1,2), *Pas à pas sans indice* (×1,0), *Pas à pas avec indice* (score de la tentative plafonné à 75 %).
  - **Règle d'unicité pour « Maîtrisé » :** exige un score ≥ 80 % sur au moins **2 unités Annales distinctes** (`distinct exercise_unit_id`) de cet archétype, dont au moins 1 sans indice. Refaire la même question après avoir vu le corrigé Annales améliore l'entraînement mais ne suffit pas à valider la maîtrise.
  - Statuts : *Non abordé* (0 tentative) · *À reprendre* (< 50 %) · *En cours* (50–79 %, ou ≥ 80 % sur 1 seule unité distincte) · *Maîtrisé* (≥ 80 % sur ≥ 2 unités distinctes dont ≥ 1 sans indice).
- **Remédiation adaptative & révision espacée :**
  - Déclenchée dès qu'une tentative obtient < 60 % ou échoue un critère bloquant : sélectionne jusqu'à **2 autres unités Annales non encore réussies** du même archétype dans la file « À retravailler ».
  - Après réussite en autonomie (≥ 75 % sans indice), planifie un rappel espacé à **J+5**, puis **J+14**.
- **Note Bac estimée (/20) :** moyenne pondérée par les poids des 4 thèmes (25 / 35 / 20 / 20), toujours affichée avec le **taux de couverture** (ex. *« 14,2 / 20 — 18 / 28 archétypes évalués »*).

### 6.5 Espace Enseignant (Déploiement dédié / équipe fermée) **[Arbitrage proposé]**

1. **Modèle d'accès prof :** déploiement dédié à un enseignant ou son équipe de maths (comptes prof créés par l'admin/sur invitation, pas d'inscription publique ouverte). Banque Annales commune à l'équipe.
2. **Gestion de classes & élèves :** création de classes (code unique), import d'élèves en lot (coller une liste de prénoms/initiales → PIN 4 chiffres générés + planche de cartes d'accès imprimables), réinitialisation PIN, export/purge de fin d'année.
3. **Tableau de bord analytique classe :**
   - **Matrice thermique *Élèves × Archétypes*** filtrable par thème.
   - **Top erreurs rédactionnelles de la classe** (30 derniers jours, agrégées par code d'erreur).
   - **Suivi d'engagement :** activité hebdomadaire, exercices complétés, ratio papier/en ligne, courbe de progression classe, export CSV.
4. **Fiche élève détaillée & retouche de copies :**
   - Profil individuel complet (courbe, maîtrise des 28 archétypes, erreurs récurrentes, historique).
   - **Revue & retouche :** copie (photos zoomables + transcription IA ou saisie en ligne) face à l'évaluation IA ; modification du score, des critères et ajout d'un commentaire prof (`teacher_override`) avec recalcul instantané des statistiques et conservation de l'évaluation IA initiale.
5. **Devoirs / Missions ciblés :** assignation à toute la classe ou à un groupe de besoin (archétypes ciblés ou exercice complet en Pas à pas / Bac blanc), date limite et suivi temps réel.
6. **Éditeur de grilles d'archétypes :** interface simple permettant au prof de modifier les critères, poids, critères bloquants et codes d'erreurs des 28 archétypes sans toucher au code.
7. **Studio d'import Annales `.tex` (V1) :**
   - Upload d'un fichier complet **Sujet `.tex` Annales + Corrigé `.tex` Annales** (contenant les 4 exercices) + métadonnées (Année, Centre, Jour, Lien Annales).
   - Découpage déterministe par exercice → le prof coche les exercices à importer.
   - Nettoyage des macros Annales (`\np`, `\e`, `\vect`, `\R`, etc.) + découpage assisté par IA en unités évaluables, génération des `admitted_prerequisites` et pré-étiquetage des archétypes/barèmes.
   - Écran de relecture prof : aperçu KaTeX énoncé + corrigé, regroupement/scission de sous-questions, upload d'image pour les figures TikZ/PSTricks complexes, puis **Publier dans la banque**.

### 6.6 Banque initiale pré-chargée (V1) **[Arbitrage proposé]**

Pour une utilisation immédiate dès le premier jour, le constructeur source et vérifie **8 à 12 vrais exercices Annales récents (sessions 2023–2025)** à partir des fichiers `.tex` publics de l'Annales (Métropole, Centres étrangers, Amérique du Nord, Polynésie), couvrant les 4 thèmes et incluant au moins **2 exercices par type de récurrence** et **2+ exercices de suite auxiliaire géométrique** afin que la remédiation automatique soit immédiatement opérationnelle.

### 6.7 Architecture technique **[Arbitrage proposé]**

- **Application web full-stack :** Next.js (App Router, TypeScript, Tailwind CSS) — responsive mobile + desktop.
- **Rendu mathématique :** KaTeX.
- **Données, Auth & Stockage :** Supabase hébergé en **UE** (PostgreSQL + RLS, Supabase Auth pour les profs sur invitation, sessions élèves signées HttpOnly sans email, Supabase Storage privé pour les copies photo, canal Realtime / polling pour le pont QR code PC → téléphone et le statut des jobs IA).
- **Correction IA asynchrone :** file de jobs en base (`grading_jobs`) traitée côté serveur avec abstraction du provider IA (par défaut Gemini API payante sans entraînement ou Vertex AI EU / Mistral EU via variables d'environnement) et validation stricte des sorties JSON (Zod).
- **Déploiement & local :** déployable sur Vercel + Supabase EU ; lançable en local avec données de démonstration et banque Annales pré-chargée.

---

## 7. Ce qui est laissé au constructeur (Builder)

- Schéma SQL exact des tables, index, migrations Supabase et politiques RLS détaillées.
- Choix précis des bibliothèques UI (ex. MathLive vs éditeur à boutons custom + KaTeX ; Recharts vs SVG dédiés pour les courbes et matrices).
- Rédaction fine des prompts IA (pas à pas, Bac blanc multi-pages, découpage `.tex`), gestion des retries/backoff de la file asynchrone et compression d'images côté client.
- Identité visuelle détaillée (palette, typographie, ergonomie mobile/desktop).
- Plan de tests (unitaires sur le moteur de maîtrise, l'unicité, la remédiation, le préprocesseur LaTeX Annales et la validation JSON ; tests d'intégration et E2E des flux critiques).
