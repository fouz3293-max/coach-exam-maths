# Coach Bac Maths — Terminale Générale (Annales Annales)

Application web adaptative d’entraînement, de correction IA (rédaction en ligne ou copie papier photographiée) et de suivi statistique personnalisé pour une classe de **Terminale Générale — Spécialité Mathématiques**, basée exclusivement sur les annales officielles de l’[Annales](https://www.generic.fr/Annales-Terminale-Generale).

## Fonctionnalités clés

- **100 % Annales Annales classées par 28 archétypes du Bac** : Suites (les 3 types de récurrence, suite auxiliaire géométrique `vₙ → uₙ → limite`, convergence monotone + point fixe, comparaison/gendarmes, seuils `ln`/Python), Fonctions & Analyse (variations, TVI, convexité, tangentes, équations différentielles, primitives/intégrales, IPP, suites d'intégrales), Probabilités (arbres, Bayes, binomiale, seuils `ln`, Bienaymé-Tchebychev, dénombrement) et Géométrie dans l'espace.
- **Double mode d'entraînement** :
  - *Pas à pas* : question par question (ou bloc de sous-questions liées), résultats admis des questions précédentes, aides graduelles, gabarits de rédaction optionnels.
  - *Bac blanc* : exercice complet avec chrono informatif, aucune aide, envoi d'une copie entière (texte ou 1 à 4 pages photo).
- **Double saisie + pont QR code PC → téléphone** : éditeur mathématique à barre de symboles avec aperçu KaTeX en direct, ou photo papier depuis smartphone sans reconnexion grâce à un QR code à usage unique (10 min).
- **Correction IA immédiate + droit de retouche prof** : file asynchrone dimensionnée pour une classe entière (35 élèves), transcription lue transparente, détection de photo illisible sans pénalité, et retouche prof recalculant instantanément la maîtrise.
- **Remédiation adaptative & statistiques précises** : carte de maîtrise par archétype, file « À retravailler » alimentée automatiquement dès qu'un critère bloquant échoue, révision espacée (`J+5` puis `J+14`), matrice thermique *Élèves × Archétypes*, top erreurs classe, export CSV, cartes PIN imprimables (zéro email élève) et Studio d’import `.tex` Annales.

## Démarrage rapide en local (zéro configuration requise)

```bash
npm install
npm run dev
```

Ouvre ensuite `http://localhost:3000`. Sans variables d'environnement Supabase/IA, l'application démarre automatiquement en **mode démonstration local** (`.local-data/`) avec :
- **10 exercices réels Annales (2023–2025)** et les **28 grilles méthodologiques** pré-chargés ;
- **Compte Prof démo** : `prof@lycee.fr` / `demo1234` ;
- **Classe Élève démo** : code classe `TERM-G1`, identifiant `lucas`, PIN `1234` (autres élèves : `sarah`/`2345`, `yanis`/`3456`, `emma`/`4567`).

## Passage en production (Vercel + Supabase UE + IA sans entraînement)

1. Crée un projet **Supabase hébergé en Union Européenne** (ex. `eu-west-3` Paris) et exécute la migration SQL [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql).
2. Crée ton compte enseignant dans Supabase Auth puis insère ton profil dans `public.teachers` (modèle équipe fermée sur invitation).
3. Renseigne les variables d'environnement (voir `.env.example`) :
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
   - `SESSION_SECRET` (chaîne aléatoire ≥ 32 caractères)
   - `GEMINI_API_KEY` (offre payante Google Gemini = zéro entraînement sur les copies) **ou** `MISTRAL_API_KEY` (hébergement strictement UE)
   - `NEXT_PUBLIC_APP_URL` (URL publique de ton déploiement Vercel, utilisée pour les QR codes)
4. Déploie sur Vercel (`npm run build`).

## Vérification technique

```bash
npm test
npm run typecheck
npm run build
```

## Attribution Annales

Tous les sujets et corrigés proviennent des annales de Terminale Générale publiées par l’**Annales** ([https://www.generic.fr/Annales-Terminale-Generale](https://www.generic.fr/Annales-Terminale-Generale)). Usage strictement pédagogique et non commercial en classe.
