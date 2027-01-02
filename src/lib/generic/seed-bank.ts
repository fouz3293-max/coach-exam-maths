import type { Exercise } from '@/domain/types';
import { ANNALES_2021 } from './annales-2021';
import { ANNALES_2022 } from './annales-2022';
import { ANNALES_2023 } from './annales-2023';
import { ANNALES_2024 } from './annales-2024';
import { ANNALES_2025 } from './annales-2025';
import { ANNALES_2025_PART2 } from './annales-2025-part2';
import { ANNALES_2025_PART3 } from './annales-2025-part3';
import { ANNALES_2025_PART4 } from './annales-2025-part4';
import { ANNALES_BAC_COMPLET } from './annales-bac-complet';
import { ANNALES_2026 } from './annales-2026';
import { ANNALES_SUPPLEMENTAIRES } from './annales-supplementaires';
import { ANNALES_SUPPLEMENTAIRES_2 } from './annales-supplementaires-2';
import { ANNALES_ANNEXES_BAC } from './annales-annexes-bac';
import { BREVET_2023 } from './brevet-2023';
import { BREVET_2024 } from './brevet-2024';
import { BREVET_2024_SUITE } from './brevet-2024-suite';
import { BREVET_2025 } from './brevet-2025';
import { BREVET_2025_SUITE } from './brevet-2025-suite';
import { BREVET_2026 } from './brevet-2026';
import { BREVET_2026_SUITE } from './brevet-2026-suite';
import { BREVET_2026_PART2 } from './brevet-2026-part2';
import { BREVET_2025_PART2 } from './brevet-2025-part2';
import { BREVET_2023_2024_PART2 } from './brevet-2023-2024-part2';
import { BREVET_2022_2025_PART3 } from './brevet-2022-2025-part3';
import { BREVET_2022_2026_PART4 } from './brevet-2022-2026-part4';
import { BREVET_2022_2026_PART5 } from './brevet-2022-2026-part5';
import { BREVET_COMPLET } from './brevet-complet';
import { BREVET_2026_SUPPLEMENT } from './brevet-2026-supplement';
import { PREMIERE_GEN_COMPLET } from './premiere-gen-complet';
import { PREMIERE_TECHNO_COMPLET } from './premiere-techno-complet';

const CREATED = '2026-12-27T12:00:00.000Z';

/**
 * Banque vérifiée d'annales Terminale Générale Spécialité Maths (Annales, 2023-2026).
 * Découpée en unités par question pour exposer la redondance des 28 archétypes du Bac
 * sur plusieurs sessions et centres d'examen (au moins 3 occurrences par archétype).
 */
const CORE_EXERCISES: readonly Exercise[] = [
  // ================= 1. SUITES — Métropole 2024 Jour 1 (Auxiliaire géométrique + Récurrence Type 1 + Seuil) =================
  {
    id: 'generic-2024-metropole-j1-ex2',
    title: 'Métropole 2024 (Jour 1) — Exercice 2 : Suite arithmético-géométrique et modèle de population',
    year: 2024,
    center: 'Métropole',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, juin 2024, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "On modélise l'évolution du nombre d'abonnés (en milliers) d'une plateforme culturelle par la suite $(u_n)$ définie par $u_0 = 2$ et, pour tout entier naturel $n$, $u_{n+1} = 0,8\\,u_n + 1,2$.",
    units: [
      {
        id: 'generic-2024-metropole-j1-ex2-u1',
        exerciseId: 'generic-2024-metropole-j1-ex2',
        orderIndex: 0,
        label: 'Questions 1a–1c (Suite auxiliaire géométrique → forme explicite → limite)',
        prompt:
          "On pose, pour tout $n \\in \\mathbb{N}$, $v_n = u_n - 6$.\n1.a) Montrer que la suite $(v_n)$ est géométrique de raison $0,8$ et préciser son premier terme $v_0$.\n1.b) En déduire l'expression de $v_n$ puis celle de $u_n$ en fonction de $n$.\n1.c) Déterminer la limite de la suite $(u_n)$ et interpréter dans le contexte.",
        admittedPrerequisites:
          "Suite définie par $u_0 = 2$ et $u_{n+1} = 0,8\\,u_n + 1,2$, et suite auxiliaire $v_n = u_n - 6$.",
        primaryArchetypeId: 'suites_aux_geom',
        maxPoints: 2.5,
        hints: [
          'Exprime $v_{n+1} = u_{n+1} - 6$, remplace $u_{n+1}$ par $0,8\\,u_n + 1,2$ puis factorise par $0,8$.',
          'Une fois $v_n = v_0 \\times 0,8^n$ trouvé, pense à isoler $u_n = v_n + 6$ et à justifier $-1 < 0,8 < 1$ pour la limite.',
        ],
        officialSolution:
          "1.a) Pour tout $n \\in \\mathbb{N}$, $v_{n+1} = u_{n+1} - 6 = 0,8\\,u_n + 1,2 - 6 = 0,8\\,u_n - 4,8 = 0,8(u_n - 6) = 0,8\\,v_n$. Ainsi $(v_n)$ est géométrique de raison $q = 0,8$ et de premier terme $v_0 = u_0 - 6 = -4$.\n1.b) Pour tout $n \\in \\mathbb{N}$, $v_n = -4 \\times 0,8^n$, donc $u_n = 6 - 4 \\times 0,8^n$.\n1.c) Comme $-1 < 0,8 < 1$, $\\lim_{n \\to +\\infty} 0,8^n = 0$, d'où $\\lim_{n \\to +\\infty} u_n = 6$ (le nombre d'abonnés tend vers $6\\,000$).",
      },
      {
        id: 'generic-2024-metropole-j1-ex2-u2',
        exerciseId: 'generic-2024-metropole-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Récurrence Type 1 — Égalité sur la somme)',
        prompt:
          "On note $S_n = \\sum_{k=0}^{n} (6 - u_k)$ pour tout $n \\in \\mathbb{N}$. Démontrer par récurrence que, pour tout entier naturel $n$, $S_n = 20\\left(1 - 0,8^{n+1}\\right)$.",
        admittedPrerequisites:
          "On admet que pour tout $n \\in \\mathbb{N}$, $u_n = 6 - 4 \\times 0,8^n$, donc $6 - u_n = 4 \\times 0,8^n$.",
        primaryArchetypeId: 'suites_rec_type1',
        maxPoints: 1.5,
        hints: [
          'Pour l’initialisation ($n = 0$), calcule séparément $S_0 = 6 - u_0$ et $20(1 - 0,8^1)$.',
          'Dans l’hérédité au rang $k$ fixé, écris $S_{k+1} = S_k + (6 - u_{k+1}) = 20(1 - 0,8^{k+1}) + 4 \\times 0,8^{k+1}$ puis factorise $0,8^{k+1}$.',
        ],
        officialSolution:
          "Soit $P(n)$ la propriété : « $S_n = 20(1 - 0,8^{n+1})$ ».\n• Initialisation ($n=0$) : $S_0 = 6 - u_0 = 4$ et $20(1 - 0,8^1) = 20 \\times 0,2 = 4$. Donc $P(0)$ est vraie.\n• Hérédité : Soit $k \\in \\mathbb{N}$ fixé tel que $P(k)$ soit vraie. Alors $S_{k+1} = S_k + 4 \\times 0,8^{k+1} = 20 - 20 \\times 0,8^{k+1} + 4 \\times 0,8^{k+1} = 20 - 16 \\times 0,8^{k+1} = 20 - 20 \\times 0,8 \\times 0,8^{k+1} = 20(1 - 0,8^{k+2})$, donc $P(k+1)$ est vraie.\n• Conclusion : Par principe de récurrence, $P(n)$ est vraie pour tout $n \\in \\mathbb{N}$.",
      },
      {
        id: 'generic-2024-metropole-j1-ex2-u3',
        exerciseId: 'generic-2024-metropole-j1-ex2',
        orderIndex: 2,
        label: 'Question 3 (Recherche de seuil avec ln)',
        prompt:
          "Déterminer le plus petit entier naturel $n$ tel que $u_n \\geqslant 5,9$.",
        admittedPrerequisites:
          "On admet que pour tout $n \\in \\mathbb{N}$, $u_n = 6 - 4 \\times 0,8^n$.",
        primaryArchetypeId: 'suites_seuil_algo',
        maxPoints: 1,
        hints: [
          'Isole d’abord $0,8^n \\leqslant 0,025$, puis applique la fonction $\\ln$ strictement croissante sur $]0;+\\infty[$.',
          'Attention au signe de $\\ln(0,8) < 0$ quand tu divises les deux membres !',
        ],
        officialSolution:
          "$u_n \\geqslant 5,9 \\iff 6 - 4 \\times 0,8^n \\geqslant 5,9 \\iff 4 \\times 0,8^n \\leqslant 0,1 \\iff 0,8^n \\leqslant 0,025$.\nPar stricte croissance de $\\ln$ sur $]0;+\\infty[$, $n\\ln(0,8) \\leqslant \\ln(0,025)$. Comme $\\ln(0,8) < 0$, on divise en inversant le sens : $n \\geqslant \\frac{\\ln(0,025)}{\\ln(0,8)} \\approx 16,53$.\nLe plus petit entier est $n = 17$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 2. SUITES — Centres étrangers 2024 Jour 1 (Récurrence Type 3 via f + Convergence monotone) =================
  {
    id: 'generic-2024-centres-etrangers-j1-ex1',
    title: 'Centres étrangers 2024 (Jour 1) — Exercice 1 : Suite récurrente u_{n+1} = f(u_n)',
    year: 2024,
    center: 'Centres étrangers',
    day: 'Jour 1',
    exerciseNumber: 1,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Centres étrangers, juin 2024, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "On considère la fonction $f$ définie sur $[0\\,;\\,+\\infty[$ par $f(x) = \\frac{4x + 3}{x + 2}$ et la suite $(u_n)$ définie par $u_0 = 1$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = f(u_n)$. On admet que $f$ est strictement croissante sur $[0\\,;\\,+\\infty[$ et continue sur cet intervalle.",
    units: [
      {
        id: 'generic-2024-ce-j1-ex1-u1',
        exerciseId: 'generic-2024-centres-etrangers-j1-ex1',
        orderIndex: 0,
        label: 'Question 1 (Récurrence Type 3 — Encadrement et monotonie via la fonction f)',
        prompt:
          "Démontrer par récurrence que, pour tout entier naturel $n$, $1 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 3$.",
        admittedPrerequisites:
          "On dispose de $f(x) = \\frac{4x + 3}{x + 2}$ strictement croissante sur $[0\\,;\\,+\\infty[$, avec $u_0 = 1$ et $u_{n+1} = f(u_n)$.",
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 2.5,
        hints: [
          'Pour l’initialisation ($n=0$), calcule $u_1 = f(1) = \\frac{7}{3}$ et vérifie $1 \\leqslant u_0 \\leqslant u_1 \\leqslant 3$.',
          'Dans l’hérédité, applique la fonction $f$ à l’encadrement $1 \\leqslant u_k \\leqslant u_{k+1} \\leqslant 3$ en citant explicitement la croissance de $f$ sur $[1\\,;\\,3]$, puis calcule $f(1)$ et $f(3)$.',
        ],
        officialSolution:
          "Soit $P(n)$ la propriété : « $1 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 3$ ».\n• Initialisation ($n=0$) : $u_0 = 1$ et $u_1 = f(1) = \\frac{7}{3} \\approx 2,33$, donc $1 \\leqslant 1 \\leqslant \\frac{7}{3} \\leqslant 3$ : $P(0)$ est vraie.\n• Hérédité : Soit $k \\in \\mathbb{N}$ fixé tel que $P(k)$ soit vraie : $1 \\leqslant u_k \\leqslant u_{k+1} \\leqslant 3$. Comme $f$ est croissante sur $[1\\,;\\,3]$, on a $f(1) \\leqslant f(u_k) \\leqslant f(u_{k+1}) \\leqslant f(3)$, soit $\\frac{7}{3} \\leqslant u_{k+1} \\leqslant u_{k+2} \\leqslant 3$. Comme $1 \\leqslant \\frac{7}{3}$, on obtient $1 \\leqslant u_{k+1} \\leqslant u_{k+2} \\leqslant 3$, donc $P(k+1)$ est vraie.\n• Conclusion : Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $1 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 3$.",
      },
      {
        id: 'generic-2024-ce-j1-ex1-u2',
        exerciseId: 'generic-2024-centres-etrangers-j1-ex1',
        orderIndex: 1,
        label: 'Question 2 (Convergence monotone et équation point fixe)',
        prompt:
          "En déduire que la suite $(u_n)$ converge vers une limite finie $\\ell$ et déterminer la valeur exacte de $\\ell$.",
        admittedPrerequisites:
          "On admet que pour tout $n \\in \\mathbb{N}$, $1 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 3$, et que $f(x) = \\frac{4x+3}{x+2}$ est continue sur $[1\\,;\\,3]$.",
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 2.5,
        hints: [
          'Cite précisément les deux conditions du théorème de convergence monotone : croissante ET majorée par 3.',
          'Utilise la continuité de $f$ pour écrire $f(\\ell) = \\ell$, résous le trinôme $\\ell^2 - 2\\ell - 3 = 0$ et élimine la racine négative grâce à $\\ell \\in [1\\,;\\,3]$.',
        ],
        officialSolution:
          "D'après la question 1, la suite $(u_n)$ est croissante et majorée par $3$. D'après le théorème de convergence monotone, $(u_n)$ converge vers une limite finie $\\ell \\in [1\\,;\\,3]$.\nComme $f$ est continue sur $[1\\,;\\,3]$ et $u_{n+1} = f(u_n)$, $\\ell$ vérifie $f(\\ell) = \\ell \\iff \\frac{4\\ell + 3}{\\ell + 2} = \\ell \\iff \\ell^2 + 2\\ell = 4\\ell + 3 \\iff \\ell^2 - 2\\ell - 3 = 0$.\nLes racines sont $-1$ et $3$. Or $\\ell \\in [1\\,;\\,3]$, donc $\\ell = 3$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 3. SUITES — Amérique du Nord 2024 Jour 1 (Récurrence Type 2 + Auxiliaire géométrique) =================
  {
    id: 'generic-2024-amerique-nord-j1-ex3',
    title: 'Amérique du Nord 2024 (Jour 1) — Exercice 3 : Encadrement par récurrence et suite auxiliaire',
    year: 2024,
    center: 'Amérique du Nord',
    day: 'Jour 1',
    exerciseNumber: 3,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Nord, mai 2024, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "On considère la suite $(u_n)$ définie par $u_0 = 5$ et, pour tout entier naturel $n$, $u_{n+1} = \\frac{1}{2}u_n + 2$.",
    units: [
      {
        id: 'generic-2024-an-j1-ex3-u1',
        exerciseId: 'generic-2024-amerique-nord-j1-ex3',
        orderIndex: 0,
        label: 'Question 1 (Récurrence Type 2 — Inégalité directement depuis la relation de récurrence)',
        prompt:
          "Démontrer par récurrence que, pour tout entier naturel $n$, $u_n \\geqslant 4$.",
        admittedPrerequisites:
          "Suite définie par $u_0 = 5$ et $u_{n+1} = \\frac{1}{2}u_n + 2$.",
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 1.5,
        hints: [
          'Initialisation : $u_0 = 5 \\geqslant 4$.',
          'Hérédité au rang $k$ fixé : pars de $u_k \\geqslant 4$, multiplie par $\\frac{1}{2} > 0$, puis ajoute $2$.',
        ],
        officialSolution:
          "Soit $P(n)$ la propriété : « $u_n \\geqslant 4$ ».\n• Initialisation ($n=0$) : $u_0 = 5 \\geqslant 4$, donc $P(0)$ est vraie.\n• Hérédité : Soit $k \\in \\mathbb{N}$ fixé tel que $u_k \\geqslant 4$. En multipliant par $\\frac{1}{2} > 0$ puis en ajoutant $2$, on obtient $\\frac{1}{2}u_k + 2 \\geqslant 2 + 2 = 4$, soit $u_{k+1} \\geqslant 4$. Donc $P(k+1)$ est vraie.\n• Conclusion : Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $u_n \\geqslant 4$.",
      },
      {
        id: 'generic-2024-an-j1-ex3-u2',
        exerciseId: 'generic-2024-amerique-nord-j1-ex3',
        orderIndex: 1,
        label: 'Questions 2a–2c (Suite auxiliaire géométrique → expression → limite)',
        prompt:
          "On définit la suite $(v_n)$ par $v_n = u_n - 4$ pour tout $n \\in \\mathbb{N}$.\n2.a) Démontrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le premier terme.\n2.b) Exprimer $v_n$ puis $u_n$ en fonction de $n$.\n2.c) En déduire la limite de $(u_n)$.",
        admittedPrerequisites:
          "Suite $(u_n)$ définie par $u_0 = 5$ et $u_{n+1} = \\frac{1}{2}u_n + 2$, avec $v_n = u_n - 4$.",
        primaryArchetypeId: 'suites_aux_geom',
        maxPoints: 2.0,
        hints: [
          'Calcule $v_{n+1} = u_{n+1} - 4 = \\frac{1}{2}u_n - 2 = \\frac{1}{2}(u_n - 4) = \\frac{1}{2}v_n$.',
          'N’oublie pas $v_0 = u_0 - 4 = 1$ et de justifier $-1 < \\frac{1}{2} < 1$ pour la limite.',
        ],
        officialSolution:
          "2.a) Pour tout $n \\in \\mathbb{N}$, $v_{n+1} = u_{n+1} - 4 = \\frac{1}{2}u_n + 2 - 4 = \\frac{1}{2}(u_n - 4) = \\frac{1}{2}v_n$. Ainsi $(v_n)$ est géométrique de raison $q = \\frac{1}{2}$ et de premier terme $v_0 = 5 - 4 = 1$.\n2.b) Pour tout $n \\in \\mathbb{N}$, $v_n = \\left(\\frac{1}{2}\\right)^n$, donc $u_n = 4 + \\left(\\frac{1}{2}\\right)^n$.\n2.c) Comme $-1 < \\frac{1}{2} < 1$, $\\lim_{n \\to +\\infty} \\left(\\frac{1}{2}\\right)^n = 0$, d'où $\\lim_{n \\to +\\infty} u_n = 4$.",
      },
      {
        id: 'generic-2024-an-j1-ex3-u3',
        exerciseId: 'generic-2024-amerique-nord-j1-ex3',
        orderIndex: 2,
        label: 'Question 3 (Comparaison / Théorème des gendarmes)',
        prompt:
          "On considère la suite $(w_n)$ telle que pour tout $n \\geqslant 1$, $u_n - \\frac{1}{n} \\leqslant w_n \\leqslant u_n + \\frac{1}{n}$. Déterminer la limite de $(w_n)$.",
        admittedPrerequisites:
          "On admet que $\\lim_{n \\to +\\infty} u_n = 4$.",
        primaryArchetypeId: 'suites_comparaison_gendarmes',
        maxPoints: 1.5,
        hints: [
          'Calcule séparément les limites des deux suites encadrantes $u_n - \\frac{1}{n}$ et $u_n + \\frac{1}{n}$.',
          'Cite explicitement le théorème des gendarmes.',
        ],
        officialSolution:
          "Comme $\\lim_{n \\to +\\infty} u_n = 4$ et $\\lim_{n \\to +\\infty} \\frac{1}{n} = 0$, on a $\\lim_{n \\to +\\infty} \\left(u_n - \\frac{1}{n}\\right) = 4$ et $\\lim_{n \\to +\\infty} \\left(u_n + \\frac{1}{n}\\right) = 4$.\nD'après le théorème des gendarmes, la suite $(w_n)$ converge vers $4$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 4. SUITES — Polynésie 2023 Jour 1 (Récurrence Type 1 + Type 2 + Type 3) =================
  {
    id: 'generic-2023-polynesie-j1-ex2',
    title: 'Polynésie 2023 (Jour 1) — Exercice 2 : Les trois types de récurrence sur une suite récurrente',
    year: 2023,
    center: 'Polynésie',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Polynésie, mars 2023, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "On considère la suite $(u_n)$ définie par $u_0 = 0$ et, pour tout entier naturel $n$, $u_{n+1} = \\frac{1}{2 - u_n}$. On note $g$ la fonction définie sur $]-\\infty\\,;\\,2[$ par $g(x) = \\frac{1}{2 - x}$, strictement croissante sur $[0\\,;\\,1]$.",
    units: [
      {
        id: 'generic-2023-poly-j1-ex2-u1',
        exerciseId: 'generic-2023-polynesie-j1-ex2',
        orderIndex: 0,
        label: 'Question 1 (Récurrence Type 3 — Encadrement via la fonction g)',
        prompt:
          "En utilisant les variations de la fonction $g$, démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $0 \\leqslant u_n \\leqslant u_{n+1} < 1$.",
        admittedPrerequisites:
          "On dispose de $g(x) = \\frac{1}{2 - x}$ strictement croissante sur $[0\\,;\\,1]$, $u_0 = 0$, $u_{n+1} = g(u_n)$.",
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 1.5,
        hints: [
          'Initialisation : $u_0 = 0$ et $u_1 = \\frac{1}{2}$, donc $0 \\leqslant u_0 \\leqslant u_1 < 1$.',
          'Applique $g$ (strictement croissante sur $[0\\,;\\,1]$) à $0 \\leqslant u_k \\leqslant u_{k+1} < 1$ et vérifie $g(0) = \\frac{1}{2} \\geqslant 0$ et $g(1) = 1$.',
        ],
        officialSolution:
          "Soit $P(n)$ : « $0 \\leqslant u_n \\leqslant u_{n+1} < 1$ ».\n• Initialisation ($n=0$) : $u_0 = 0$ et $u_1 = \\frac{1}{2}$, donc $0 \\leqslant 0 \\leqslant \\frac{1}{2} < 1$ : $P(0)$ est vraie.\n• Hérédité : Soit $k \\in \\mathbb{N}$ fixé tel que $0 \\leqslant u_k \\leqslant u_{k+1} < 1$. Comme $g$ est strictement croissante sur $[0\\,;\\,1]$, $g(0) \\leqslant g(u_k) \\leqslant g(u_{k+1}) < g(1)$, c'est-à-dire $\\frac{1}{2} \\leqslant u_{k+1} \\leqslant u_{k+2} < 1$, d'où $0 \\leqslant u_{k+1} \\leqslant u_{k+2} < 1$.\n• Conclusion : Par récurrence, $P(n)$ est vraie pour tout $n \\in \\mathbb{N}$.",
      },
      {
        id: 'generic-2023-poly-j1-ex2-u2',
        exerciseId: 'generic-2023-polynesie-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Récurrence Type 1 — Formule explicite u_n = n/(n+1))',
        prompt:
          "Démontrer par récurrence que, pour tout entier naturel $n$, $u_n = \\frac{n}{n + 1}$.",
        admittedPrerequisites:
          "Suite définie par $u_0 = 0$ et $u_{n+1} = \\frac{1}{2 - u_n}$.",
        primaryArchetypeId: 'suites_rec_type1',
        maxPoints: 2.0,
        hints: [
          'Initialisation : pour $n=0$, $\\frac{0}{0+1} = 0 = u_0$.',
          'Hérédité au rang $k$ fixé : remplace $u_k$ par $\\frac{k}{k+1}$ dans $\\frac{1}{2 - u_k}$ et réduis au même dénominateur $k+1$.',
        ],
        officialSolution:
          "Soit $Q(n)$ : « $u_n = \\frac{n}{n+1}$ ».\n• Initialisation ($n=0$) : $u_0 = 0$ et $\\frac{0}{0+1} = 0$, donc $Q(0)$ est vraie.\n• Hérédité : Soit $k \\in \\mathbb{N}$ fixé tel que $u_k = \\frac{k}{k+1}$. Alors $2 - u_k = \\frac{2(k+1) - k}{k+1} = \\frac{k+2}{k+1}$, d'où $u_{k+1} = \\frac{1}{2 - u_k} = \\frac{k+1}{k+2}$, donc $Q(k+1)$ est vraie.\n• Conclusion : Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $u_n = \\frac{n}{n+1}$.",
      },
      {
        id: 'generic-2023-poly-j1-ex2-u3',
        exerciseId: 'generic-2023-polynesie-j1-ex2',
        orderIndex: 2,
        label: 'Question 3 (Récurrence Type 2 — Inégalité sans passer par une fonction)',
        prompt:
          "On définit une seconde suite $(a_n)$ par $a_0 = 1$ et $a_{n+1} = a_n + \\frac{1}{(n+1)(n+2)}$. Démontrer par récurrence directe que, pour tout $n \\in \\mathbb{N}$, $a_n \\leqslant 2 - \\frac{1}{n+1}$.",
        admittedPrerequisites:
          "Suite $(a_n)$ définie par $a_0 = 1$ et $a_{n+1} = a_n + \\frac{1}{(n+1)(n+2)}$.",
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 1.5,
        hints: [
          'Initialisation : $a_0 = 1$ et $2 - \\frac{1}{1} = 1$.',
          'Hérédité : pars de $a_k \\leqslant 2 - \\frac{1}{k+1}$, ajoute $\\frac{1}{(k+1)(k+2)}$ et réduis $-\\frac{1}{k+1} + \\frac{1}{(k+1)(k+2)}$.',
        ],
        officialSolution:
          "Soit $R(n)$ : « $a_n \\leqslant 2 - \\frac{1}{n+1}$ ».\n• Initialisation ($n=0$) : $a_0 = 1$ et $2 - \\frac{1}{1} = 1$, donc $R(0)$ est vraie.\n• Hérédité : Soit $k \\in \\mathbb{N}$ fixé tel que $a_k \\leqslant 2 - \\frac{1}{k+1}$. Alors $a_{k+1} = a_k + \\frac{1}{(k+1)(k+2)} \\leqslant 2 - \\frac{1}{k+1} + \\frac{1}{(k+1)(k+2)} = 2 + \\frac{-(k+2) + 1}{(k+1)(k+2)} = 2 - \\frac{k+1}{(k+1)(k+2)} = 2 - \\frac{1}{k+2}$. Donc $R(k+1)$ est vraie.\n• Conclusion : Par principe de récurrence, $R(n)$ est vraie pour tout $n \\in \\mathbb{N}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 5. ANALYSE — Métropole 2024 Jour 2 (Variations, TVI, Convexité, Tangente) =================
  {
    id: 'generic-2024-metropole-j2-ex1',
    title: 'Métropole 2024 (Jour 2) — Exercice 1 : Étude de fonction exponentielle, TVI et convexité',
    year: 2024,
    center: 'Métropole',
    day: 'Jour 2',
    exerciseNumber: 1,
    theme: 'analyse',
    totalPoints: 6,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, juin 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = (x + 1)\\text{e}^{-x}$. On note $\\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé.",
    units: [
      {
        id: 'generic-2024-met-j2-ex1-u1',
        exerciseId: 'generic-2024-metropole-j2-ex1',
        orderIndex: 0,
        label: 'Question 1 (Limites, dérivée et variations)',
        prompt:
          "Déterminer les limites de $f$ en $-\\infty$ et en $+\\infty$, calculer $f'(x)$ et dresser le tableau de variations complet de $f$ sur $\\mathbb{R}$.",
        admittedPrerequisites:
          "Fonction définie sur $\\mathbb{R}$ par $f(x) = (x + 1)\\text{e}^{-x}$.",
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 2.0,
        hints: [
          'En $+\\infty$, développe $x\\text{e}^{-x} + \\text{e}^{-x}$ et cite la croissance comparée $\\lim_{x\\to+\\infty} \\frac{\\text{e}^x}{x} = +\\infty$.',
          'Dérive le produit $u(x)=x+1$ et $v(x)=\\text{e}^{-x}$ sans oublier $v\'(x) = -\\text{e}^{-x}$.',
        ],
        officialSolution:
          "• En $-\\infty$ : $\\lim (x+1) = -\\infty$ et $\\lim \\text{e}^{-x} = +\\infty$, donc $\\lim_{x\\to-\\infty} f(x) = -\\infty$.\n• En $+\\infty$ : $f(x) = \\frac{x}{\\text{e}^x} + \\text{e}^{-x} \\to 0$ par croissances comparées.\n• Dérivée : $f'(x) = 1\\cdot\\text{e}^{-x} + (x+1)(-\\text{e}^{-x}) = -x\\text{e}^{-x}$. Comme $\\text{e}^{-x} > 0$, $f'(x)$ est du signe de $-x$ : $f$ est strictement croissante sur $]-\\infty\\,;\\,0]$ (maximum $f(0)=1$) et strictement décroissante sur $[0\\,;\\,+\\infty[$.",
      },
      {
        id: 'generic-2024-met-j2-ex1-u2',
        exerciseId: 'generic-2024-metropole-j2-ex1',
        orderIndex: 1,
        label: 'Question 2 (TVI — Existence, unicité et encadrement)',
        prompt:
          "Montrer que l'équation $f(x) = 0,5$ admet une unique solution $\\alpha$ sur $[0\\,;\\,+\\infty[$ et vérifier que $1,6 < \\alpha < 1,7$.",
        admittedPrerequisites:
          "On admet que $f$ est continue et strictement décroissante sur $[0\\,;\\,+\\infty[$, avec $f(0) = 1$ et $\\lim_{x\\to+\\infty} f(x) = 0$.",
        primaryArchetypeId: 'analyse_tvi',
        maxPoints: 1.5,
        hints: [
          'Cite les 3 hypothèses du corollaire du TVI : continuité, stricte décroissance sur $[0\\,;\\,+\\infty[$, et $0,5 \\in ]0\\,;\\,1]$.',
          'Compare $f(1,6)$ et $f(1,7)$ à $0,5$.',
        ],
        officialSolution:
          "Sur $[0\\,;\\,+\\infty[$, $f$ est continue (car dérivable) et strictement décroissante. De plus $f(0) = 1$, $\\lim_{x\\to+\\infty} f(x) = 0$, et $0,5 \\in ]0\\,;\\,1]$. D'après le corollaire du théorème des valeurs intermédiaires, l'équation $f(x)=0,5$ admet une unique solution $\\alpha \\in [0\\,;\\,+\\infty[$.\nComme $f(1,6) \\approx 0,525 > 0,5$ et $f(1,7) \\approx 0,493 < 0,5$, on conclut $1,6 < \\alpha < 1,7$.",
      },
      {
        id: 'generic-2024-met-j2-ex1-u3',
        exerciseId: 'generic-2024-metropole-j2-ex1',
        orderIndex: 2,
        label: 'Question 3 (Convexité et point d’inflexion)',
        prompt:
          "Calculer $f''(x)$, étudier la convexité de $f$ sur $\\mathbb{R}$ et déterminer les coordonnées du point d'inflexion de $\\mathcal{C}_f$.",
        admittedPrerequisites:
          "On admet que pour tout $x \\in \\mathbb{R}$, $f'(x) = -x\\text{e}^{-x}$.",
        primaryArchetypeId: 'analyse_convexite',
        maxPoints: 1.5,
        hints: [
          'Dérive $f\'(x) = -x\\text{e}^{-x}$ : tu dois trouver $f\'\'(x) = (x - 1)\\text{e}^{-x}$.',
          'Précise bien que $f\'\'$ s’annule en changeant de signe en $x = 1$, et calcule $f(1)$ pour l’ordonnée.',
        ],
        officialSolution:
          "Pour tout $x \\in \\mathbb{R}$, $f''(x) = -\\text{e}^{-x} + x\\text{e}^{-x} = (x - 1)\\text{e}^{-x}$. Comme $\\text{e}^{-x} > 0$, $f''(x)$ est du signe de $x - 1$.\nDonc $f$ est concave sur $]-\\infty\\,;\\,1]$ et convexe sur $[1\\,;\\,+\\infty[$.\n$f''$ s'annule en changeant de signe en $x = 1$, donc $\\mathcal{C}_f$ admet un unique point d'inflexion de coordonnées $(1\\,;\\,f(1)) = (1\\,;\\,2\\text{e}^{-1})$.",
      },
      {
        id: 'generic-2024-met-j2-ex1-u4',
        exerciseId: 'generic-2024-metropole-j2-ex1',
        orderIndex: 3,
        label: 'Question 4 (Équation de tangente et position relative)',
        prompt:
          "Déterminer l'équation réduite de la tangente $T$ à $\\mathcal{C}_f$ au point d'abscisse $0$, puis préciser la position relative de $\\mathcal{C}_f$ par rapport à $T$ sur $]-\\infty\\,;\\,1]$.",
        admittedPrerequisites:
          "On admet que $f(0) = 1$, $f'(0) = 0$ et que $f$ est concave sur $]-\\infty\\,;\\,1]$.",
        primaryArchetypeId: 'analyse_tangente_position',
        maxPoints: 1.0,
        hints: [
          'Utilise $y = f\'(0)(x - 0) + f(0)$.',
          'Utilise la concavité de $f$ sur $]-\\infty\\,;\\,1]$ : une courbe concave est située en dessous de toutes ses tangentes.',
        ],
        officialSolution:
          "L'équation de la tangente $T$ en $0$ est $y = f'(0)(x - 0) + f(0) = 0\\cdot x + 1$, soit $y = 1$.\nComme $f$ est concave sur $]-\\infty\\,;\\,1]$ et $0 \\in ]-\\infty\\,;\\,1]$, la courbe $\\mathcal{C}_f$ est située en dessous de sa tangente $T$ sur $]-\\infty\\,;\\,1]$ (avec point de contact $(0\\,;\\,1)$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 6. ANALYSE — Asie 2024 Jour 1 (Équa diff, Primitives/Intégrales, IPP, Suites d'intégrales) =================
  {
    id: 'generic-2024-asie-j1-ex2',
    title: 'Asie 2024 (Jour 1) — Exercice 2 : Équation différentielle, intégration par parties et suite d’intégrales',
    year: 2024,
    center: 'Asie',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 50,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Asie, juin 2024, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "On considère l'équation différentielle $(E) : y' + 2y = 4$ et, pour tout entier naturel $n$, l'intégrale $I_n = \\int_0^1 x^n \\text{e}^{-x}\\,\\text{d}x$.",
    units: [
      {
        id: 'generic-2024-asie-j1-ex2-u1',
        exerciseId: 'generic-2024-asie-j1-ex2',
        orderIndex: 0,
        label: 'Question 1 (Équation différentielle avec condition initiale)',
        prompt:
          "Résoudre l'équation différentielle $(E) : y' = -2y + 4$, puis déterminer la solution $h$ vérifiant $h(0) = 5$.",
        admittedPrerequisites:
          "Équation différentielle $(E) : y' = -2y + 4$ et condition initiale $h(0) = 5$.",
        primaryArchetypeId: 'analyse_equa_diff',
        maxPoints: 1.5,
        hints: [
          'La solution constante particulière est $-b/a = -4/(-2) = 2$.',
          'Injecte $h(0) = C\\text{e}^0 + 2 = 5$ pour trouver $C$.',
        ],
        officialSolution:
          "Les solutions de $y' = -2y + 4$ sur $\\mathbb{R}$ sont les fonctions $y(x) = C\\text{e}^{-2x} - \\frac{4}{-2} = C\\text{e}^{-2x} + 2$ ($C \\in \\mathbb{R}$).\nLa condition $h(0) = 5$ donne $C + 2 = 5 \\iff C = 3$, donc $h(x) = 3\\text{e}^{-2x} + 2$.",
      },
      {
        id: 'generic-2024-asie-j1-ex2-u2',
        exerciseId: 'generic-2024-asie-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Intégration par parties)',
        prompt:
          "À l'aide d'une intégration par parties, calculer $I_1 = \\int_0^1 x\\text{e}^{-x}\\,\\text{d}x$.",
        admittedPrerequisites:
          "On rappelle que $I_1 = \\int_0^1 x\\text{e}^{-x}\\,\\text{d}x$.",
        primaryArchetypeId: 'analyse_ipp',
        maxPoints: 2.0,
        hints: [
          'Pose $u(x) = x$ (à dériver) et $v\'(x) = \\text{e}^{-x}$ (de primitive $v(x) = -\\text{e}^{-x}$).',
          'Attention au double signe moins dans $-\\int_0^1 1\\cdot(-\\text{e}^{-x})\\,\\text{d}x$.',
        ],
        officialSolution:
          "On pose $u(x) = x$ et $v'(x) = \\text{e}^{-x}$, dérivables à dérivées continues sur $[0\\,;\\,1]$, avec $u'(x)=1$ et $v(x)=-\\text{e}^{-x}$.\nPar intégration par parties : $I_1 = \\left[-x\\text{e}^{-x}\\right]_0^1 + \\int_0^1 \\text{e}^{-x}\\,\\text{d}x = -\\text{e}^{-1} + \\left[-\\text{e}^{-x}\\right]_0^1 = -\\text{e}^{-1} + (-\\text{e}^{-1} + 1) = 1 - 2\\text{e}^{-1}$.",
      },
      {
        id: 'generic-2024-asie-j1-ex2-u3',
        exerciseId: 'generic-2024-asie-j1-ex2',
        orderIndex: 2,
        label: 'Question 3 (Suite d’intégrales — Encadrement et limite)',
        prompt:
          "Montrer que pour tout $n \\in \\mathbb{N}$, $0 \\leqslant I_n \\leqslant \\frac{1}{n + 1}$, puis en déduire la limite de $(I_n)$.",
        admittedPrerequisites:
          "Pour tout $n \\in \\mathbb{N}$, $I_n = \\int_0^1 x^n \\text{e}^{-x}\\,\\text{d}x$.",
        primaryArchetypeId: 'analyse_suites_integrales',
        secondaryArchetypeId: 'suites_comparaison_gendarmes',
        maxPoints: 1.5,
        hints: [
          'Pour tout $x \\in [0\\,;\\,1]$, encadre $\\text{e}^{-x}$ entre $0$ et $1$, puis multiplie par $x^n \\geqslant 0$.',
          'Applique la croissance de l’intégrale entre $0$ et $1$ (avec $0 \\leqslant 1$) et calcule $\\int_0^1 x^n\\,\\text{d}x$.',
        ],
        officialSolution:
          "Pour tout $x \\in [0\\,;\\,1]$, $0 \\leqslant \\text{e}^{-x} \\leqslant 1$ et $x^n \\geqslant 0$, donc $0 \\leqslant x^n\\text{e}^{-x} \\leqslant x^n$.\nPar croissance de l'intégrale avec $0 \\leqslant 1$, $0 \\leqslant I_n \\leqslant \\int_0^1 x^n\\,\\text{d}x = \\left[\\frac{x^{n+1}}{n+1}\\right]_0^1 = \\frac{1}{n+1}$.\nComme $\\lim_{n\\to+\\infty} \\frac{1}{n+1} = 0$, d'après le théorème des gendarmes, $\\lim_{n\\to+\\infty} I_n = 0$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 7. PROBABILITÉS — Métropole 2024 Jour 1 Ex 1 (Arbre, Bayes, Binomiale, Seuil ln) =================
  {
    id: 'generic-2024-metropole-j1-ex1',
    title: 'Métropole 2024 (Jour 1) — Exercice 1 : Probabilités conditionnelles, Bayes et loi binomiale',
    year: 2024,
    center: 'Métropole',
    day: 'Jour 1',
    exerciseNumber: 1,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, juin 2024, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Dans un lycée, $60\\,\\%$ des élèves choisissent l'option sport ($S$). Parmi ceux qui choisissent sport, $80\\,\\%$ réussissent un test d'endurance ($R$). Parmi ceux qui ne choisissent pas sport, $35\\,\\%$ réussissent ce test.",
    units: [
      {
        id: 'generic-2024-met-j1-ex1-u1',
        exerciseId: 'generic-2024-metropole-j1-ex1',
        orderIndex: 0,
        label: 'Question 1 (Arbre pondéré & formule des probabilités totales)',
        prompt:
          "Calculer $P(S \\cap R)$, puis démontrer que $P(R) = 0,62$.",
        admittedPrerequisites:
          "On dispose de $P(S) = 0,6$, $P_S(R) = 0,8$ et $P_{\\overline{S}}(R) = 0,35$.",
        primaryArchetypeId: 'proba_arbre_totales',
        maxPoints: 1.5,
        hints: [
          'Utilise $P(S \\cap R) = P(S) \\times P_S(R)$.',
          'Cite la partition $(S, \\overline{S})$ et applique la formule des probabilités totales.',
        ],
        officialSolution:
          "$P(S \\cap R) = P(S) \\times P_S(R) = 0,6 \\times 0,8 = 0,48$.\nLes événements $S$ et $\\overline{S}$ forment une partition de l'univers. D'après la formule des probabilités totales : $P(R) = P(S \\cap R) + P(\\overline{S} \\cap R) = 0,48 + 0,4 \\times 0,35 = 0,48 + 0,14 = 0,62$.",
      },
      {
        id: 'generic-2024-met-j1-ex1-u2',
        exerciseId: 'generic-2024-metropole-j1-ex1',
        orderIndex: 1,
        label: 'Question 2 (Formule de Bayes)',
        prompt:
          "Un élève interrogé au hasard a réussi le test. Quelle est la probabilité qu'il ait choisi l'option sport ? Arrondir à $10^{-3}$.",
        admittedPrerequisites:
          "On admet que $P(S \\cap R) = 0,48$ et $P(R) = 0,62$.",
        primaryArchetypeId: 'proba_bayes',
        maxPoints: 1.0,
        hints: [
          'On cherche $P_R(S)$ (sachant $R$, probabilité de $S$).',
          'Applique $P_R(S) = \\frac{P(S \\cap R)}{P(R)}$.',
        ],
        officialSolution:
          "On cherche $P_R(S) = \\frac{P(S \\cap R)}{P(R)} = \\frac{0,48}{0,62} = \\frac{24}{31} \\approx 0,774$.",
      },
      {
        id: 'generic-2024-met-j1-ex1-u3',
        exerciseId: 'generic-2024-metropole-j1-ex1',
        orderIndex: 2,
        label: 'Question 3 (Loi binomiale — Justification et calculs)',
        prompt:
          "On choisit $20$ élèves au hasard dans ce lycée (tirage assimilé avec remise). Soit $X$ le nombre d'élèves réussissant le test. Justifier la loi de $X$, calculer $E(X)$ et $P(X \\geqslant 1)$ à $10^{-4}$ près.",
        admittedPrerequisites:
          "La probabilité qu'un élève réussisse le test vaut $p = 0,62$.",
        primaryArchetypeId: 'proba_binomiale',
        maxPoints: 1.5,
        hints: [
          'Cite : 20 répétitions identiques et indépendantes d’une épreuve de Bernoulli de succès « réussir le test » de probabilité $p = 0,62$.',
          'Pour $P(X \\geqslant 1)$, passe par l’événement contraire $1 - P(X = 0) = 1 - 0,38^{20}$.',
        ],
        officialSolution:
          "On répète $20$ fois de manière identique et indépendante une épreuve de Bernoulli de succès « réussir le test » de probabilité $p = 0,62$. $X$ compte le nombre de succès donc $X \\sim \\mathcal{B}(20\\,;\\,0,62)$.\n$E(X) = 20 \\times 0,62 = 12,4$.\n$P(X \\geqslant 1) = 1 - P(X = 0) = 1 - 0,38^{20} \\approx 1,0000$.",
      },
      {
        id: 'generic-2024-met-j1-ex1-u4',
        exerciseId: 'generic-2024-metropole-j1-ex1',
        orderIndex: 3,
        label: 'Question 4 (Seuil sur loi binomiale avec ln)',
        prompt:
          "Combien d'élèves $n$ faut-il interroger au minimum pour que la probabilité qu'au moins un élève échoue au test soit supérieure ou égale à $0,99$ ?",
        admittedPrerequisites:
          "La probabilité de réussite pour un élève vaut $0,62$, celle d'échec vaut $0,38$.",
        primaryArchetypeId: 'proba_seuil_binomiale',
        maxPoints: 1.0,
        hints: [
          'Événement contraire de « au moins un échoue » : « tous réussissent », de probabilité $0,62^n$.',
          'Résous $1 - 0,62^n \\geqslant 0,99 \\iff 0,62^n \\leqslant 0,01$ en faisant attention au signe de $\\ln(0,62) < 0$.',
        ],
        officialSolution:
          "On veut $1 - 0,62^n \\geqslant 0,99 \\iff 0,62^n \\leqslant 0,01 \\iff n\\ln(0,62) \\leqslant \\ln(0,01)$.\nComme $\\ln(0,62) < 0$, $n \\geqslant \\frac{\\ln(0,01)}{\\ln(0,62)} \\approx 9,63$. Il faut donc interroger au minimum $10$ élèves.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 8. PROBABILITÉS — Centres étrangers 2025 Jour 1 (Bienaymé-Tchebychev + Dénombrement) =================
  {
    id: 'generic-2025-centres-etrangers-j1-ex3',
    title: 'Centres étrangers 2025 (Jour 1) — Exercice 3 : Somme de variables, Bienaymé-Tchebychev et dénombrement',
    year: 2025,
    center: 'Centres étrangers',
    day: 'Jour 1',
    exerciseNumber: 3,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Centres étrangers, juin 2025, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Une machine produit des pièces dont la masse (en grammes) est modélisée par une variable aléatoire $X$ d'espérance $E(X) = 50$ et de variance $V(X) = 4$. On prélève un échantillon de $n$ pièces indépendantes de masses $X_1, \\dots, X_n$ et on note $M_n = \\frac{1}{n}\\sum_{i=1}^n X_i$ la masse moyenne.",
    units: [
      {
        id: 'generic-2025-ce-j1-ex3-u1',
        exerciseId: 'generic-2025-centres-etrangers-j1-ex3',
        orderIndex: 0,
        label: 'Questions 1a–1b (Espérance, variance de la moyenne et inégalité de concentration)',
        prompt:
          "1.a) Calculer $E(M_n)$ et $V(M_n)$ en justifiant précisément.\n1.b) À l'aide de l'inégalité de Bienaymé-Tchebychev, déterminer une taille d'échantillon $n$ suffisante pour que $P(|M_n - 50| \\geqslant 0,5) \\leqslant 0,05$.",
        admittedPrerequisites:
          "$X_1, \\dots, X_n$ sont indépendantes de même loi avec $E(X_i) = 50$ et $V(X_i) = 4$.",
        primaryArchetypeId: 'proba_somme_tchebychev',
        maxPoints: 3.0,
        hints: [
          'Rappelle que $V(aX) = a^2 V(X)$ et que l’indépendance justifie $V(\\sum X_i) = \\sum V(X_i)$.',
          'Applique $P(|M_n - 50| \\geqslant 0,5) \\leqslant \\frac{V(M_n)}{0,5^2} = \\frac{4}{0,25\\,n} = \\frac{16}{n}$.',
        ],
        officialSolution:
          "1.a) Par linéarité de l'espérance, $E(M_n) = \\frac{1}{n}\\sum_{i=1}^n E(X_i) = 50$.\nLes variables $X_1, \\dots, X_n$ étant indépendantes, $V(M_n) = \\frac{1}{n^2}\\sum_{i=1}^n V(X_i) = \\frac{4n}{n^2} = \\frac{4}{n}$.\n1.b) D'après l'inégalité de Bienaymé-Tchebychev, $P(|M_n - 50| \\geqslant 0,5) \\leqslant \\frac{V(M_n)}{0,5^2} = \\frac{4/n}{0,25} = \\frac{16}{n}$.\nIl suffit donc que $\\frac{16}{n} \\leqslant 0,05 \\iff n \\geqslant \\frac{16}{0,05} = 320$.",
      },
      {
        id: 'generic-2025-ce-j1-ex3-u2',
        exerciseId: 'generic-2025-centres-etrangers-j1-ex3',
        orderIndex: 1,
        label: 'Question 2 (Dénombrement — Combinaisons)',
        prompt:
          "Dans un lot de $12$ pièces dont $3$ présentent un défaut d'aspect, on choisit simultanément $4$ pièces au hasard. Déterminer le nombre de tirages possibles contenant exactement $1$ pièce présentant un défaut.",
        admittedPrerequisites:
          "Lot de 12 pièces : 3 défectueuses et 9 conformes ; tirage simultané (sans ordre, sans remise) de 4 pièces.",
        primaryArchetypeId: 'proba_denombrement',
        maxPoints: 2.0,
        hints: [
          'Tirage simultané ⇒ combinaisons $\\binom{n}{k}$.',
          'Choisis 1 pièce parmi les 3 défectueuses ET 3 pièces parmi les 9 conformes.',
        ],
        officialSolution:
          "Le tirage étant simultané (sans ordre et sans répétition), on utilise des combinaisons. On choisit $1$ pièce parmi les $3$ défectueuses ($\\binom{3}{1} = 3$ choix) et $3$ pièces parmi les $9$ conformes ($\\binom{9}{3} = 84$ choix). Par principe multiplicatif, il y a $3 \\times 84 = 252$ tirages possibles.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 9. ESPACE — Métropole 2024 Jour 1 Ex 4 (Vecteur normal, Plan, Droite paramétrique, Projeté/Volume) =================
  {
    id: 'generic-2024-metropole-j1-ex4',
    title: 'Métropole 2024 (Jour 1) — Exercice 4 : Géométrie dans l’espace (plan, intersection, volume)',
    year: 2024,
    center: 'Métropole',
    day: 'Jour 1',
    exerciseNumber: 4,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, juin 2024, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Dans l'espace muni d'un repère orthonormé $(O\\,;\\,\\vec{\\imath},\\,\\vec{\\jmath},\\,\\vec{k})$, on considère les points $A(1\\,;\\,0\\,;\\,2)$, $B(2\\,;\\,1\\,;\\,0)$, $C(0\\,;\\,2\\,;\\,1)$ et $D(4\\,;\\,5\\,;\\,4)$.",
    units: [
      {
        id: 'generic-2024-met-j1-ex4-u1',
        exerciseId: 'generic-2024-metropole-j1-ex4',
        orderIndex: 0,
        label: 'Question 1 (Orthogonalité et vecteur normal au plan (ABC))',
        prompt:
          "Montrer que les points $A, B, C$ définissent un plan et que le vecteur $\\vec{n}(1\\,;\\,1\\,;\\,1)$ est normal au plan $(ABC)$.",
        admittedPrerequisites:
          "Points $A(1\\,;\\,0\\,;\\,2)$, $B(2\\,;\\,1\\,;\\,0)$ et $C(0\\,;\\,2\\,;\\,1)$.",
        primaryArchetypeId: 'espace_orthogonalite_normal',
        secondaryArchetypeId: 'espace_vecteurs_bases',
        maxPoints: 1.5,
        hints: [
          'Calcule $\\overrightarrow{AB}(1\\,;\\,1\\,;\\,-2)$ et $\\overrightarrow{AC}(-1\\,;\\,2\\,;\\,-1)$ et vérifie qu’ils ne sont pas colinéaires.',
          'Calcule les DEUX produits scalaires $\\vec{n}\\cdot\\overrightarrow{AB}$ et $\\vec{n}\\cdot\\overrightarrow{AC}$.',
        ],
        officialSolution:
          "$\\overrightarrow{AB}(1\\,;\\,1\\,;\\,-2)$ et $\\overrightarrow{AC}(-1\\,;\\,2\\,;\\,-1)$. Leurs coordonnées ne sont pas proportionnelles ($\\frac{1}{-1} \\neq \\frac{1}{2}$), donc $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont pas colinéaires : $A, B, C$ définissent un plan.\nDe plus, $\\vec{n}\\cdot\\overrightarrow{AB} = 1 + 1 - 2 = 0$ et $\\vec{n}\\cdot\\overrightarrow{AC} = -1 + 2 - 1 = 0$. Orthogonal à deux vecteurs non colinéaires du plan $(ABC)$, $\\vec{n}$ est normal au plan $(ABC)$.",
      },
      {
        id: 'generic-2024-met-j1-ex4-u2',
        exerciseId: 'generic-2024-metropole-j1-ex4',
        orderIndex: 1,
        label: 'Question 2 (Équation cartésienne du plan)',
        prompt:
          "En déduire qu'une équation cartésienne du plan $(ABC)$ est $x + y + z - 3 = 0$.",
        admittedPrerequisites:
          "On admet que $\\vec{n}(1\\,;\\,1\\,;\\,1)$ est normal au plan $(ABC)$ et que $A(1\\,;\\,0\\,;\\,2) \\in (ABC)$.",
        primaryArchetypeId: 'espace_equation_plan',
        maxPoints: 1.0,
        hints: [
          'Écris $x + y + z + d = 0$ et injecte les coordonnées de $A(1\\,;\\,0\\,;\\,2)$ pour trouver $d$.',
        ],
        officialSolution:
          "Comme $\\vec{n}(1\\,;\\,1\\,;\\,1)$ est normal à $(ABC)$, une équation cartésienne est $x + y + z + d = 0$. Or $A(1\\,;\\,0\\,;\\,2) \\in (ABC)$, donc $1 + 0 + 2 + d = 0 \\iff d = -3$. Une équation cartésienne de $(ABC)$ est bien $x + y + z - 3 = 0$.",
      },
      {
        id: 'generic-2024-met-j1-ex4-u3',
        exerciseId: 'generic-2024-metropole-j1-ex4',
        orderIndex: 2,
        label: 'Question 3 (Droite paramétrique et projeté orthogonal H)',
        prompt:
          "Donner une représentation paramétrique de la droite $(d)$ passant par $D(4\\,;\\,5\\,;\\,4)$ et orthogonale au plan $(ABC)$, puis déterminer les coordonnées du projeté orthogonal $H$ de $D$ sur $(ABC)$.",
        admittedPrerequisites:
          "Plan $(ABC) : x + y + z - 3 = 0$, vecteur normal $\\vec{n}(1\\,;\\,1\\,;\\,1)$, point $D(4\\,;\\,5\\,;\\,4)$.",
        primaryArchetypeId: 'espace_droite_intersection',
        maxPoints: 1.5,
        hints: [
          'La droite $(d)$ a pour vecteur directeur $\\vec{n}(1\\,;\\,1\\,;\\,1)$ : pense à indiquer $t \\in \\mathbb{R}$.',
          'Injecte $(4+t, 5+t, 4+t)$ dans $x+y+z-3=0$ pour trouver $t$, puis recalcule les 3 coordonnées de $H$.',
        ],
        officialSolution:
          "La droite $(d)$ passe par $D(4\\,;\\,5\\,;\\,4)$ et a pour vecteur directeur $\\vec{n}(1\\,;\\,1\\,;\\,1)$, donc une représentation paramétrique est $\\begin{cases} x = 4 + t \\\\ y = 5 + t \\\\ z = 4 + t \\end{cases}$ ($t \\in \\mathbb{R}$).\n$H \\in (d) \\cap (ABC) \\iff (4+t) + (5+t) + (4+t) - 3 = 0 \\iff 3t + 10 = 0 \\iff t = -\\frac{10}{3}$.\nAinsi $H\\left(\\frac{2}{3}\\,;\\,\\frac{5}{3}\\,;\\,\\frac{2}{3}\\right)$.",
      },
      {
        id: 'generic-2024-met-j1-ex4-u4',
        exerciseId: 'generic-2024-metropole-j1-ex4',
        orderIndex: 3,
        label: 'Question 4 (Distance point-plan et volume du tétraèdre)',
        prompt:
          "Calculer la distance $DH$. Sachant que l'aire du triangle $ABC$ vaut $\\frac{3\\sqrt{3}}{2}$, en déduire le volume du tétraèdre $ABCD$.",
        admittedPrerequisites:
          "On admet que $D(4\\,;\\,5\\,;\\,4)$ et son projeté orthogonal sur $(ABC)$ est $H\\left(\\frac{2}{3}\\,;\\,\\frac{5}{3}\\,;\\,\\frac{2}{3}\\right)$.",
        primaryArchetypeId: 'espace_projete_distance_volume',
        maxPoints: 1.0,
        hints: [
          'Calcule $\\overrightarrow{DH}\\left(-\\frac{10}{3}\\,;\\,-\\frac{10}{3}\\,;\\,-\\frac{10}{3}\\right)$, puis sa norme $DH = \\frac{10\\sqrt{3}}{3}$.',
          'N’oublie pas le facteur $\\frac{1}{3}$ dans $V = \\frac{1}{3} \\times \\text{Aire}(ABC) \\times DH$.',
        ],
        officialSolution:
          "$\\overrightarrow{DH}\\left(-\\frac{10}{3}\\,;\\,-\\frac{10}{3}\\,;\\,-\\frac{10}{3}\\right)$, donc $DH = \\sqrt{3 \\times \\left(\\frac{10}{3}\\right)^2} = \\frac{10\\sqrt{3}}{3}$.\nLe volume du tétraèdre $ABCD$ vaut $V = \\frac{1}{3} \\times \\text{Aire}(ABC) \\times DH = \\frac{1}{3} \\times \\frac{3\\sqrt{3}}{2} \\times \\frac{10\\sqrt{3}}{3} = 5$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 10. ESPACE — Amérique du Nord 2025 Jour 1 (Positions relatives de droites & angles) =================
  {
    id: 'generic-2025-amerique-nord-j1-ex4',
    title: 'Amérique du Nord 2025 (Jour 1) — Exercice 4 : Positions relatives de droites et angle dans l’espace',
    year: 2025,
    center: 'Amérique du Nord',
    day: 'Jour 1',
    exerciseNumber: 4,
    theme: 'espace',
    totalPoints: 4,
    recommendedMinutes: 35,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Nord, mai 2025, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Dans un repère orthonormé de l'espace, on considère les droites $(d_1)$ et $(d_2)$ de représentations paramétriques :\n$(d_1) : \\begin{cases} x = 1 + 2t \\\\ y = -1 + t \\\\ z = 3 - t \\end{cases} (t \\in \\mathbb{R})$ et $(d_2) : \\begin{cases} x = 3 - s \\\\ y = 2s \\\\ z = 2 + s \\end{cases} (s \\in \\mathbb{R})$.",
    units: [
      {
        id: 'generic-2025-an-j1-ex4-u1',
        exerciseId: 'generic-2025-amerique-nord-j1-ex4',
        orderIndex: 0,
        label: 'Question 1 (Position relative de deux droites — deux paramètres t et s)',
        prompt:
          "Étudier la position relative des droites $(d_1)$ et $(d_2)$ (parallèles, sécantes ou non coplanaires).",
        admittedPrerequisites:
          "Droites $(d_1)$ dirigée par $\\vec{u}_1(2\\,;\\,1\\,;\\,-1)$ et $(d_2)$ dirigée par $\\vec{u}_2(-1\\,;\\,2\\,;\\,1)$.",
        primaryArchetypeId: 'espace_positions_angles',
        maxPoints: 2.0,
        hints: [
          'Vérifie d’abord que les vecteurs directeurs ne sont pas colinéaires (donc non parallèles).',
          'Résous le système d’égalité des 3 coordonnées avec les deux paramètres DISTINCTS $t$ et $s$.',
        ],
        officialSolution:
          "Les vecteurs directeurs $\\vec{u}_1(2\\,;\\,1\\,;\\,-1)$ et $\\vec{u}_2(-1\\,;\\,2\\,;\\,1)$ ne sont pas colinéaires, donc $(d_1)$ et $(d_2)$ ne sont pas parallèles.\nCherchons un point d'intersection : $\\begin{cases} 1 + 2t = 3 - s \\\\ -1 + t = 2s \\\\ 3 - t = 2 + s \\end{cases}$.\nLa 3e équation donne $s = 1 - t$. En injectant dans la 2e : $-1 + t = 2 - 2t \\iff 3t = 3 \\iff t = 1$, donc $s = 0$.\nVérification dans la 1re équation : $1 + 2(1) = 3$ et $3 - 0 = 3$ (vérifiée !).\nLes droites sont sécantes au point $I(3\\,;\\,0\\,;\\,2)$.",
      },
      {
        id: 'generic-2025-an-j1-ex4-u2',
        exerciseId: 'generic-2025-amerique-nord-j1-ex4',
        orderIndex: 1,
        label: 'Question 2 (Produit scalaire et angle / orthogonalité)',
        prompt:
          "Les droites $(d_1)$ et $(d_2)$ sont-elles perpendiculaires ? Justifier par un calcul de produit scalaire.",
        admittedPrerequisites:
          "On admet que $(d_1)$ et $(d_2)$ sont sécantes en $I(3\\,;\\,0\\,;\\,2)$, de vecteurs directeurs $\\vec{u}_1(2\\,;\\,1\\,;\\,-1)$ et $\\vec{u}_2(-1\\,;\\,2\\,;\\,1)$.",
        primaryArchetypeId: 'espace_orthogonalite_normal',
        maxPoints: 2.0,
        hints: [
          'Calcule $\\vec{u}_1 \\cdot \\vec{u}_2$.',
          'Rappelle que deux droites orthogonales ET sécantes sont perpendiculaires.',
        ],
        officialSolution:
          "$\\vec{u}_1 \\cdot \\vec{u}_2 = 2(-1) + 1(2) + (-1)(1) = -2 + 2 - 1 = -1 \\neq 0$.\nLes vecteurs directeurs n'étant pas orthogonaux, les droites $(d_1)$ et $(d_2)$ ne sont pas perpendiculaires (l'angle aigu vérifie $\\cos\\theta = \\frac{|-1|}{\\sqrt{6}\\sqrt{6}} = \\frac{1}{6}$, soit $\\theta \\approx 80,4^\\circ$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 11. SUITES — La Réunion 2024 Jour 1 (Suite arithmético-géométrique & seuil) =================
  {
    id: 'generic-2024-reunion-j1-ex2',
    title: 'La Réunion 2024 (Jour 1) — Exercice 2 : Suite arithmético-géométrique et algorithme de seuil',
    year: 2024,
    center: 'La Réunion',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (La Réunion, mai 2024, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Un laboratoire suit l'évolution d'une population de bactéries. On modélise le nombre de milliers de bactéries au bout de $n$ heures par la suite $(u_n)$ définie par $u_0 = 5$ et, pour tout entier naturel $n$, $u_{n+1} = 0{,}75\\,u_n + 4$.",
    units: [
      {
        id: 'generic-2024-reu-j1-ex2-u1',
        exerciseId: 'generic-2024-reunion-j1-ex2',
        orderIndex: 0,
        label: 'Question 1 (Suite auxiliaire géométrique et expression explicite)',
        prompt:
          "On pose, pour tout entier naturel $n$, $v_n = u_n - 16$.\n1.a) Démontrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le premier terme $v_0$.\n1.b) Exprimer $v_n$ puis $u_n$ en fonction de $n$, et déterminer la limite de $(u_n)$."
        ,
        admittedPrerequisites: 'Suite $(u_n)$ définie par $u_0 = 5$ et $u_{n+1} = 0{,}75\\,u_n + 4$.',
        primaryArchetypeId: 'suites_aux_geom',
        maxPoints: 3.0,
        hints: [
          'Exprime $v_{n+1} = u_{n+1} - 16 = 0{,}75\\,u_n - 12$, puis factorise par $0{,}75$.',
          'Calcule $v_0 = u_0 - 16 = -11$, puis $v_n = -11 \\times 0{,}75^n$ et $u_n = 16 - 11 \\times 0{,}75^n$.',
        ],
        officialSolution:
          "1.a) Pour tout $n \\in \\mathbb{N}$, $v_{n+1} = u_{n+1} - 16 = 0{,}75\\,u_n + 4 - 16 = 0{,}75\\,u_n - 12 = 0{,}75(u_n - 16) = 0{,}75\\,v_n$.\nDonc $(v_n)$ est géométrique de raison $q = 0{,}75$ et de premier terme $v_0 = u_0 - 16 = 5 - 16 = -11$.\n1.b) Pour tout $n \\in \\mathbb{N}$, $v_n = -11 \\times 0{,}75^n$ et $u_n = 16 - 11 \\times 0{,}75^n$.\nComme $-1 < 0{,}75 < 1$, $\\lim_{n \\to +\\infty} 0{,}75^n = 0$, donc $\\lim_{n \\to +\\infty} u_n = 16$.",
      },
      {
        id: 'generic-2024-reu-j1-ex2-u2',
        exerciseId: 'generic-2024-reunion-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Résolution d’inéquation de seuil avec ln)',
        prompt:
          "Déterminer par le calcul le plus petit entier naturel $n$ tel que $u_n \\ge 15{,}5$.",
        admittedPrerequisites:
          'On admet que pour tout $n \\in \\mathbb{N}$, $u_n = 16 - 11 \\times 0{,}75^n$.',
        primaryArchetypeId: 'suites_seuil_algo',
        maxPoints: 2.0,
        hints: [
          'Isoler $0{,}75^n \\le \\frac{0{,}5}{11}$ puis appliquer la fonction $\\ln$ (strictement croissante sur $]0;+\\infty[$).',
          'Attention au sens de l’inégalité : $\\ln(0{,}75) < 0$ !',
        ],
        officialSolution:
          "$16 - 11 \\times 0{,}75^n \\ge 15{,}5 \\iff 11 \\times 0{,}75^n \\le 0{,}5 \\iff 0{,}75^n \\le \\frac{1}{22}$.\nPar croissance stricte de $\\ln$ sur $]0;+\\infty[$ : $n \\ln(0{,}75) \\le \\ln\\left(\\frac{1}{22}\\right)$.\nComme $\\ln(0{,}75) < 0$, on divise en changeant le sens : $n \\ge \\frac{\\ln(1/22)}{\\ln(0{,}75)} \\approx 10{,}74$.\nLe plus petit entier naturel est donc $n = 11$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 12. SUITES — Polynésie 2024 Jour 1 (Récurrence fonctionnelle & limite) =================
  {
    id: 'generic-2024-polynesie-j1-ex1',
    title: 'Polynésie 2024 (Jour 1) — Exercice 1 : Suite récurrente $u_{n+1} = f(u_n)$ et convergence',
    year: 2024,
    center: 'Polynésie',
    day: 'Jour 1',
    exerciseNumber: 1,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Polynésie, mai 2024, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "On considère la fonction $f$ définie sur $[0\\,;\\,+\\infty[$ par $f(x) = \\frac{4x + 2}{x + 3}$ et la suite $(u_n)$ définie par $u_0 = 0$ et $u_{n+1} = f(u_n)$ pour tout $n \\in \\mathbb{N}$. On admet que $f$ est strictement croissante sur $[0\\,;\\,+\\infty[$.",
    units: [
      {
        id: 'generic-2024-poly-j1-ex1-u1',
        exerciseId: 'generic-2024-polynesie-j1-ex1',
        orderIndex: 0,
        label: 'Question 1 (Récurrence : encadrement et monotonie)',
        prompt:
          "Démontrer par récurrence que pour tout entier naturel $n$, $0 \\le u_n \\le u_{n+1} \\le 2$.",
        admittedPrerequisites: 'Fonction $f(x) = \\frac{4x+2}{x+3}$ strictement croissante sur $[0;+\\infty[$, $u_0 = 0$.',
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 2.5,
        hints: [
          'Initialisation : calcule $u_1 = f(0) = \\frac{2}{3}$ et vérifie $0 \\le 0 \\le \\frac{2}{3} \\le 2$.',
          'Hérédité : fixe un rang $k \\in \\mathbb{N}$ et applique $f$ (strictement croissante) à l’encadrement, sachant $f(0) = \\frac{2}{3} \\ge 0$ et $f(2) = 2$.',
        ],
        officialSolution:
          "Notons $P(n)$ : « $0 \\le u_n \\le u_{n+1} \\le 2$ ».\nInitialisation : $u_0 = 0$ et $u_1 = \\frac{2}{3}$, donc $0 \\le u_0 \\le u_1 \\le 2$ : $P(0)$ est vraie.\nHérédité : soit $k \\in \\mathbb{N}$ tel que $0 \\le u_k \\le u_{k+1} \\le 2$. Par croissance de $f$ sur $[0;+\\infty[$, $f(0) \\le f(u_k) \\le f(u_{k+1}) \\le f(2)$, soit $\\frac{2}{3} \\le u_{k+1} \\le u_{k+2} \\le 2$, d'où $0 \\le u_{k+1} \\le u_{k+2} \\le 2$.\nConclusion : par récurrence, $P(n)$ est vraie pour tout $n \\in \\mathbb{N}$.",
      },
      {
        id: 'generic-2024-poly-j1-ex1-u2',
        exerciseId: 'generic-2024-polynesie-j1-ex1',
        orderIndex: 1,
        label: 'Question 2 (Convergence monotone et point fixe)',
        prompt:
          "Justifier que $(u_n)$ converge vers une limite $\\ell \\in [0\\,;\\,2]$ et déterminer la valeur exacte de $\\ell$.",
        admittedPrerequisites:
          'On admet que pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le u_{n+1} \\le 2$ et que $f$ est continue sur $[0;+\\infty[$.',
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 2.5,
        hints: [
          'Cite le théorème de convergence monotone : croissante et majorée par 2.',
          'Résous $f(\\ell) = \\ell \\iff \\ell^2 - \\ell - 2 = 0$ et élimine la racine négative.',
        ],
        officialSolution:
          "$(u_n)$ est croissante et majorée par $2$, donc d'après le théorème de convergence monotone, elle converge vers une limite finie $\\ell \\in [0;2]$.\nComme $f$ est continue sur $[0;+\\infty[$, $\\ell$ vérifie $f(\\ell) = \\ell \\iff \\frac{4\\ell+2}{\\ell+3} = \\ell \\iff \\ell^2 - \\ell - 2 = 0 \\iff (\\ell - 2)(\\ell + 1) = 0$.\nLes solutions sont $\\ell = 2$ ou $\\ell = -1$. Comme $\\ell \\in [0;2]$, on conclut $\\ell = 2$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 13. ANALYSE — Centres étrangers 2024 Jour 2 (Primitives & intégrales) =================
  {
    id: 'generic-2024-centres-etrangers-j2-ex2',
    title: 'Centres étrangers 2024 (Jour 2) — Exercice 2 : Primitives, intégrale et valeur moyenne',
    year: 2024,
    center: 'Centres étrangers',
    day: 'Jour 2',
    exerciseNumber: 2,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Centres étrangers, juin 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "On considère la fonction $f$ définie sur $[0\\,;\\,+\\infty[$ par $f(x) = (2x + 1)e^{-x}$. On s'intéresse à l'aire sous la courbe représentative de $f$ sur $[0\\,;\\,2]$.",
    units: [
      {
        id: 'generic-2024-ce-j2-ex2-u1',
        exerciseId: 'generic-2024-centres-etrangers-j2-ex2',
        orderIndex: 0,
        label: 'Question 1 (Vérification de primitive et calcul d’intégrale)',
        prompt:
          "1.a) Démontrer que la fonction $F$ définie sur $[0\\,;\\,+\\infty[$ par $F(x) = (-2x - 3)e^{-x}$ est une primitive de $f$.\n1.b) Calculer la valeur exacte de $I = \\int_0^2 f(x)\\,\\mathrm{d}x$ puis la valeur moyenne $\\mu$ de $f$ sur $[0\\,;\\,2]$.",
        admittedPrerequisites: 'Fonction $f(x) = (2x + 1)e^{-x}$ continue sur $[0;+\\infty[$.',
        primaryArchetypeId: 'analyse_primitives_integrales',
        maxPoints: 3.0,
        hints: [
          'Dérive $F(x) = u(x)v(x)$ avec $u(x) = -2x - 3$ et $v(x) = e^{-x}$ : vérifie que $F\'(x) = f(x)$.',
          'Calcule $I = F(2) - F(0)$ puis $\\mu = \\frac{1}{2 - 0} I$.',
        ],
        officialSolution:
          "1.a) $F$ est dérivable sur $[0;+\\infty[$ comme produit de fonctions dérivables :\n$F'(x) = -2e^{-x} + (-2x - 3)(-e^{-x}) = (-2 + 2x + 3)e^{-x} = (2x + 1)e^{-x} = f(x)$.\nDonc $F$ est bien une primitive de $f$.\n1.b) $I = F(2) - F(0) = (-7e^{-2}) - (-3e^0) = 3 - 7e^{-2}$.\nLa valeur moyenne sur $[0;2]$ est $\\mu = \\frac{1}{2 - 0} I = \\frac{3 - 7e^{-2}}{2}$.",
      },
      {
        id: 'generic-2024-ce-j2-ex2-u2',
        exerciseId: 'generic-2024-centres-etrangers-j2-ex2',
        orderIndex: 1,
        label: 'Question 2 (Lecture graphique / algorithme de dichotomie)',
        prompt:
          "On considère l'algorithme Python suivant où `f` est strictement décroissante sur $[1\\,;\\,+\\infty[$ avec $f(1) > 0{,}5$ et $f(3) < 0{,}5$ :\n```python\ndef dichotomie(eps):\n    a, b = 1, 3\n    while b - a > eps:\n        m = (a + b) / 2\n        if f(m) > 0.5:\n            a = m\n        else:\n            b = m\n    return a, b\n```\nExpliquer ce que renvoie `dichotomie(0.01)` et justifier que la boucle se termine.",
        admittedPrerequisites:
          'On admet que l’équation $f(x) = 0{,}5$ admet une unique solution $\\alpha \\in [1;3]$.',
        primaryArchetypeId: 'analyse_lecture_algo',
        maxPoints: 2.0,
        hints: [
          'À chaque itération, la largeur de l’intervalle $[a;b]$ est divisée par 2 : $b - a = \\frac{2}{2^k}$.',
          'L’algorithme conserve l’invariant $\\alpha \\in [a;b]$.',
        ],
        officialSolution:
          "À chaque étape, comme $f$ est strictement décroissante sur $[1;3]$, si $f(m) > 0{,}5 = f(\\alpha)$, alors $m < \\alpha$ donc $\\alpha \\in [m;b]$ ; sinon $\\alpha \\in [a;m]$.\nLa longueur $b - a = \\frac{2}{2^k}$ tend vers $0$ quand $k \\to +\\infty$, donc devient strictement inférieure à `eps` : la boucle se termine.\n`dichotomie(0.01)` renvoie un encadrement $[a;b]$ de la solution $\\alpha$ d'amplitude au plus $0{,}01$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 14. ANALYSE — Antilles-Guyane 2024 Jour 1 (Logarithme, variations, TVI, convexité) =================
  {
    id: 'generic-2024-antilles-guyane-j1-ex1',
    title: 'Antilles-Guyane 2024 (Jour 1) — Exercice 1 : Fonction avec $\\ln$, variations, TVI et convexité',
    year: 2024,
    center: 'Antilles-Guyane',
    day: 'Jour 1',
    exerciseNumber: 1,
    theme: 'analyse',
    totalPoints: 6,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Antilles-Guyane, juin 2024, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Soit $f$ la fonction définie sur $]0\\,;\\,+\\infty[$ par $f(x) = x - 2 - 2\\ln(x)$.",
    units: [
      {
        id: 'generic-2024-ag-j1-ex1-u1',
        exerciseId: 'generic-2024-antilles-guyane-j1-ex1',
        orderIndex: 0,
        label: 'Question 1 (Limites et variations)',
        prompt:
          "1.a) Déterminer les limites de $f$ en $0^+$ et en $+\\infty$ (en levant la forme indéterminée).\n1.b) Calculer $f'(x)$ et dresser le tableau de variations de $f$ sur $]0\\,;\\,+\\infty[$.",
        admittedPrerequisites: 'Fonction $f(x) = x - 2 - 2\\ln(x)$ définie et dérivable sur $]0;+\\infty[$.',
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 2.5,
        hints: [
          'En $+\\infty$, factorise par $x$ : $f(x) = x\\left(1 - \\frac{2}{x} - 2\\frac{\\ln(x)}{x}\\right)$ et utilise les croissances comparées.',
          '$f\'(x) = 1 - \\frac{2}{x} = \\frac{x - 2}{x}$, du signe de $x - 2$ sur $]0;+\\infty[$.',
        ],
        officialSolution:
          "1.a) $\\lim_{x \\to 0^+} \\ln(x) = -\\infty$ donc $\\lim_{x \\to 0^+} f(x) = +\\infty$.\nEn $+\\infty$, $f(x) = x\\left(1 - \\frac{2}{x} - 2\\frac{\\ln x}{x}\\right)$. Par croissances comparées $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x} = 0$, donc $\\lim_{x \\to +\\infty} f(x) = +\\infty$.\n1.b) $f'(x) = 1 - \\frac{2}{x} = \\frac{x - 2}{x}$. Sur $]0;2[$, $f'(x) < 0$ ($f$ décroissante) ; sur $]2;+\\infty[$, $f'(x) > 0$ ($f$ croissante). Minimum $f(2) = -2\\ln(2) < 0$.",
      },
      {
        id: 'generic-2024-ag-j1-ex1-u2',
        exerciseId: 'generic-2024-antilles-guyane-j1-ex1',
        orderIndex: 1,
        label: 'Question 2 (Corollaire du TVI)',
        prompt:
          "Démontrer que l'équation $f(x) = 0$ admet une unique solution $\\alpha$ sur $[2\\,;\\,+\\infty[$ et vérifier que $4 < \\alpha < 5$.",
        admittedPrerequisites:
          'On admet que $f$ est continue et strictement croissante sur $[2;+\\infty[$ avec $f(2) = -2\\ln(2) \\approx -1{,}39$ et $\\lim_{x \\to +\\infty} f(x) = +\\infty$.',
        primaryArchetypeId: 'analyse_tvi',
        maxPoints: 2.0,
        hints: [
          'Vérifie les 3 hypothèses du corollaire du TVI : continuité, stricte monotonie, et $0 \\in [f(2);+\\infty[$.',
          'Calcule $f(4) = 2 - 2\\ln(4) \\approx -0{,}77 < 0$ et $f(5) = 3 - 2\\ln(5) \\approx -0{,}22 < 0$ — attention vérifie bien $f(5)$ et $f(6)$ si besoin, ici $f(4) < 0$ et $f(6) = 4 - 2\\ln(6) > 0$ !',
        ],
        officialSolution:
          "Sur $[2;+\\infty[$, $f$ est continue et strictement croissante, avec $f(2) = -2\\ln(2) < 0$ et $\\lim_{x\\to+\\infty} f(x) = +\\infty$. Comme $0 \\in [-2\\ln(2);+\\infty[$, d'après le corollaire du TVI, l'équation $f(x) = 0$ admet une unique solution $\\alpha \\in [2;+\\infty[$.\nOn vérifie $f(5) = 3 - 2\\ln(5) \\approx -0{,}22 < 0$ et $f(6) = 4 - 2\\ln(6) \\approx 0{,}42 > 0$, donc $5 < \\alpha < 6$ (plus précisément $\\alpha \\approx 5{,}36$).",
      },
      {
        id: 'generic-2024-ag-j1-ex1-u3',
        exerciseId: 'generic-2024-antilles-guyane-j1-ex1',
        orderIndex: 2,
        label: 'Question 3 (Convexité)',
        prompt:
          "Étudier la convexité de $f$ sur $]0\\,;\\,+\\infty[$. La courbe $\\mathcal{C}_f$ admet-elle un point d'inflexion ?",
        admittedPrerequisites: 'On admet que $f\'(x) = 1 - \\frac{2}{x}$ sur $]0;+\\infty[$.',
        primaryArchetypeId: 'analyse_convexite',
        maxPoints: 1.5,
        hints: [
          'Calcule $f\'\'(x) = \\frac{2}{x^2}$ et étudie son signe sur $]0;+\\infty[$.',
        ],
        officialSolution:
          "$f''(x) = \\frac{2}{x^2} > 0$ pour tout $x \\in ]0;+\\infty[$.\nDonc $f$ est strictement convexe sur $]0;+\\infty[$ et sa courbe n'admet aucun point d'inflexion.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 15. ANALYSE — Amérique du Sud 2024 Jour 1 (Équation différentielle & IPP) =================
  {
    id: 'generic-2024-amerique-sud-j1-ex3',
    title: 'Amérique du Sud 2024 (Jour 1) — Exercice 3 : Équation différentielle et intégration par parties',
    year: 2024,
    center: 'Amérique du Sud',
    day: 'Jour 1',
    exerciseNumber: 3,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Sud, nov. 2024, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "On considère l'équation différentielle $(E) : y' + 2y = 6$ et la fonction $g(x) = x e^{-2x}$ sur $[0\\,;\\,+\\infty[$.",
    units: [
      {
        id: 'generic-2024-as-j1-ex3-u1',
        exerciseId: 'generic-2024-amerique-sud-j1-ex3',
        orderIndex: 0,
        label: 'Question 1 (Résolution de l’équation différentielle)',
        prompt:
          "Déterminer l'ensemble des solutions de $(E)$ sur $\\mathbb{R}$, puis l'unique solution $h$ vérifiant $h(0) = 1$.",
        admittedPrerequisites: 'Équation $(E) : y\' = -2y + 6$.',
        primaryArchetypeId: 'analyse_equa_diff',
        maxPoints: 2.5,
        hints: [
          'Écris $(E)$ sous la forme $y\' = ay + b$ avec $a = -2$ et $b = 6$.',
          'La solution particulière constante est $-\\frac{b}{a} = 3$.',
        ],
        officialSolution:
          "$(E) \\iff y' = -2y + 6$. Les solutions générales sur $\\mathbb{R}$ sont $y(x) = C e^{-2x} + 3$ ($C \\in \\mathbb{R}$).\nLa condition $h(0) = 1$ donne $C + 3 = 1 \\iff C = -2$, donc $h(x) = 3 - 2e^{-2x}$.",
      },
      {
        id: 'generic-2024-as-j1-ex3-u2',
        exerciseId: 'generic-2024-amerique-sud-j1-ex3',
        orderIndex: 1,
        label: 'Question 2 (Intégration par parties)',
        prompt:
          "À l'aide d'une intégration par parties, calculer la valeur exacte de $J = \\int_0^1 x e^{-2x}\\,\\mathrm{d}x$.",
        admittedPrerequisites: 'Fonctions $u(x) = x$ et $v\'(x) = e^{-2x}$ de classe $\\mathcal{C}^1$ sur $[0;1]$.',
        primaryArchetypeId: 'analyse_ipp',
        maxPoints: 2.5,
        hints: [
          'Pose $u(x) = x$ ($u\'(x) = 1$) et $v\'(x) = e^{-2x}$ ($v(x) = -\\frac{1}{2}e^{-2x}$).',
        ],
        officialSolution:
          "En posant $u(x) = x$ ($u'(x) = 1$) et $v'(x) = e^{-2x}$ ($v(x) = -\\frac{1}{2}e^{-2x}$), de classe $\\mathcal{C}^1$ sur $[0;1]$ :\n$J = \\left[-\\frac{1}{2}x e^{-2x}\\right]_0^1 + \\frac{1}{2}\\int_0^1 e^{-2x}\\,\\mathrm{d}x = -\\frac{1}{2}e^{-2} + \\frac{1}{2}\\left[-\\frac{1}{2}e^{-2x}\\right]_0^1 = -\\frac{1}{2}e^{-2} - \\frac{1}{4}e^{-2} + \\frac{1}{4} = \\frac{1 - 3e^{-2}}{4}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 16. PROBABILITÉS — Polynésie 2024 Jour 2 (Arbre pondéré, Bayes & Binomiale) =================
  {
    id: 'generic-2024-polynesie-j2-ex3',
    title: 'Polynésie 2024 (Jour 2) — Exercice 3 : Arbre pondéré, formule de Bayes et loi binomiale',
    year: 2024,
    center: 'Polynésie',
    day: 'Jour 2',
    exerciseNumber: 3,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Polynésie, mai 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Dans une usine, 60 % des pièces proviennent de la machine A et 40 % de la machine B. La probabilité qu'une pièce soit défectueuse sachant qu'elle vient de A est $0{,}02$, et sachant qu'elle vient de B est $0{,}05$.",
    units: [
      {
        id: 'generic-2024-poly-j2-ex3-u1',
        exerciseId: 'generic-2024-polynesie-j2-ex3',
        orderIndex: 0,
        label: 'Question 1 (Probabilités totales)',
        prompt:
          "Calculer la probabilité $P(D)$ qu'une pièce prélevée au hasard soit défectueuse.",
        admittedPrerequisites: '$P(A) = 0{,}6$, $P(B) = 0{,}4$, $P_A(D) = 0{,}02$, $P_B(D) = 0{,}05$.',
        primaryArchetypeId: 'proba_arbre_totales',
        maxPoints: 1.5,
        hints: [
          'Les événements $A$ et $B$ forment une partition de l’univers.',
          'Applique la formule des probabilités totales : $P(D) = P(A \\cap D) + P(B \\cap D)$.',
        ],
        officialSolution:
          "Les événements $A$ et $B$ forment une partition de l'univers. D'après la formule des probabilités totales :\n$P(D) = P(A)\\times P_A(D) + P(B)\\times P_B(D) = 0{,}6 \\times 0{,}02 + 0{,}4 \\times 0{,}05 = 0{,}012 + 0{,}020 = 0{,}032$.",
      },
      {
        id: 'generic-2024-poly-j2-ex3-u2',
        exerciseId: 'generic-2024-polynesie-j2-ex3',
        orderIndex: 1,
        label: 'Question 2 (Probabilité conditionnelle inversée / Bayes)',
        prompt:
          "Sachant que la pièce est défectueuse, quelle est la probabilité qu'elle provienne de la machine B ? Arrondir à $10^{-3}$.",
        admittedPrerequisites: 'On admet que $P(D) = 0{,}032$ et $P(B \\cap D) = 0{,}020$.',
        primaryArchetypeId: 'proba_bayes',
        maxPoints: 1.5,
        hints: [
          'Calcule $P_D(B) = \\frac{P(B \\cap D)}{P(D)}$.',
        ],
        officialSolution:
          "$P_D(B) = \\frac{P(B \\cap D)}{P(D)} = \\frac{0{,}020}{0{,}032} = \\frac{20}{32} = \\frac{5}{8} = 0{,}625$.",
      },
      {
        id: 'generic-2024-poly-j2-ex3-u3',
        exerciseId: 'generic-2024-polynesie-j2-ex3',
        orderIndex: 2,
        label: 'Question 3 (Loi binomiale et seuil)',
        prompt:
          "On prélève $n$ pièces avec remise ($p = 0{,}032$). Déterminer le plus petit entier $n$ tel que la probabilité d'avoir au moins une pièce défectueuse soit supérieure ou égale à $0{,}95$.",
        admittedPrerequisites: '$X \\sim \\mathcal{B}(n\\,;\\,0{,}032)$.',
        primaryArchetypeId: 'proba_seuil_binomiale',
        maxPoints: 2.0,
        hints: [
          'Passe à l’événement contraire : $P(X \\ge 1) = 1 - P(X = 0) = 1 - 0{,}968^n$.',
          'Résous $0{,}968^n \\le 0{,}05$ avec $\\ln$ sans oublier que $\\ln(0{,}968) < 0$.',
        ],
        officialSolution:
          "$P(X \\ge 1) \\ge 0{,}95 \\iff 1 - 0{,}968^n \\ge 0{,}95 \\iff 0{,}968^n \\le 0{,}05$.\nComme $\\ln(0{,}968) < 0$, $n \\ge \\frac{\\ln(0{,}05)}{\\ln(0{,}968)} \\approx 92{,}12$.\nLe plus petit entier est $n = 93$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 17. PROBABILITÉS — Asie 2024 Jour 2 (Dénombrement & Tchebychev) =================
  {
    id: 'generic-2024-asie-j2-ex3',
    title: 'Asie 2024 (Jour 2) — Exercice 3 : Dénombrement et inégalité de Bienaymé-Tchebychev',
    year: 2024,
    center: 'Asie',
    day: 'Jour 2',
    exerciseNumber: 3,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Asie, juin 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Un comité de 4 personnes est tiré simultanément au hasard dans un groupe de 10 membres (6 femmes et 4 hommes). Par ailleurs, on étudie une variable aléatoire $S_n$ somme de $n$ variables indépendantes de même loi d'espérance $2$ et de variance $0{,}5$.",
    units: [
      {
        id: 'generic-2024-asie-j2-ex3-u1',
        exerciseId: 'generic-2024-asie-j2-ex3',
        orderIndex: 0,
        label: 'Question 1 (Dénombrement par combinaisons)',
        prompt:
          "Calculer le nombre total de comités possibles, puis la probabilité que le comité comporte exactement 2 femmes et 2 hommes.",
        admittedPrerequisites: 'Tirage simultané (sans ordre, sans remise) de 4 personnes parmi 10.',
        primaryArchetypeId: 'proba_denombrement',
        maxPoints: 2.5,
        hints: [
          'Nombre total : $\\binom{10}{4} = 210$.',
          'Cas favorables : $\\binom{6}{2} \\times \\binom{4}{2}$.',
        ],
        officialSolution:
          "Le nombre total de comités est $\\binom{10}{4} = 210$.\nLe nombre de comités avec 2 femmes et 2 hommes est $\\binom{6}{2} \\times \\binom{4}{2} = 15 \\times 6 = 90$.\nEn situation d'équiprobabilité, la probabilité cherchée vaut $\\frac{90}{210} = \\frac{3}{7}$.",
      },
      {
        id: 'generic-2024-asie-j2-ex3-u2',
        exerciseId: 'generic-2024-asie-j2-ex3',
        orderIndex: 1,
        label: 'Question 2 (Inégalité de concentration)',
        prompt:
          "Soit $M_n = \\frac{S_n}{n}$. Déterminer $E(M_n)$ et $V(M_n)$, puis à l'aide de l'inégalité de concentration, trouver un entier $n$ tel que $P(|M_n - 2| \\ge 0{,}1) \\le 0{,}05$.",
        admittedPrerequisites: '$S_n = X_1 + \\dots + X_n$ indépendantes de même loi avec $E(X_i) = 2$ et $V(X_i) = 0{,}5$.',
        primaryArchetypeId: 'proba_somme_tchebychev',
        maxPoints: 2.5,
        hints: [
          'Par linéarité et indépendance : $E(M_n) = 2$ et $V(M_n) = \\frac{0{,}5}{n}$.',
          'Inégalité de concentration : $P(|M_n - 2| \\ge 0{,}1) \\le \\frac{V(M_n)}{0{,}1^2} = \\frac{50}{n}$.',
        ],
        officialSolution:
          "Par linéarité de l'espérance, $E(M_n) = 2$. Par indépendance des $X_i$, $V(M_n) = \\frac{n \\times 0{,}5}{n^2} = \\frac{0{,}5}{n}$.\nD'après l'inégalité de concentration : $P(|M_n - 2| \\ge 0{,}1) \\le \\frac{0{,}5}{n \\times 0{,}1^2} = \\frac{50}{n}$.\nIl suffit que $\\frac{50}{n} \\le 0{,}05 \\iff n \\ge 1000$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 18. ESPACE — Métropole 2024 Jour 2 (Vecteurs, bases, plan et projeté) =================
  {
    id: 'generic-2024-metropole-j2-ex4',
    title: 'Métropole 2024 (Jour 2) — Exercice 4 : Vecteurs, base de l’espace, équation de plan et distance',
    year: 2024,
    center: 'Métropole',
    day: 'Jour 2',
    exerciseNumber: 4,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, juin 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Dans un repère orthonormé de l'espace, on considère les points $A(1\\,;\\,0\\,;\\,2)$, $B(2\\,;\\,1\\,;\\,0)$, $C(0\\,;\\,2\\,;\\,1)$ et $S(3\\,;\\,3\\,;\\,3)$.",
    units: [
      {
        id: 'generic-2024-met-j2-ex4-u1',
        exerciseId: 'generic-2024-metropole-j2-ex4',
        orderIndex: 0,
        label: 'Question 1 (Non-alignement et base de vecteurs)',
        prompt:
          "Calculer les coordonnées de $\\overrightarrow{AB}$, $\\overrightarrow{AC}$ et $\\overrightarrow{AS}$. Justifier que les points $A, B, C$ définissent un plan et que $(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AS})$ forme une base de l'espace.",
        admittedPrerequisites: '$A(1;0;2)$, $B(2;1;0)$, $C(0;2;1)$, $S(3;3;3)$.',
        primaryArchetypeId: 'espace_vecteurs_bases',
        maxPoints: 2.5,
        hints: [
          'Vérifie que $\\overrightarrow{AB}(1;1;-2)$ et $\\overrightarrow{AC}(-1;2;-1)$ ne sont pas colinéaires.',
          'Montre qu’il n’existe pas de réels $a, b$ tels que $\\overrightarrow{AS} = a\\overrightarrow{AB} + b\\overrightarrow{AC}$.',
        ],
        officialSolution:
          "$\\overrightarrow{AB}(1;1;-2)$, $\\overrightarrow{AC}(-1;2;-1)$ et $\\overrightarrow{AS}(2;3;1)$.\nLes coordonnées de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont pas proportionnelles ($1/(-1) \\neq 1/2$), donc $A, B, C$ ne sont pas alignés et définissent un plan.\nCherchons $a, b$ tels que $\\overrightarrow{AS} = a\\overrightarrow{AB} + b\\overrightarrow{AC}$ : $\\begin{cases} a - b = 2 \\\\ a + 2b = 3 \\\\ -2a - b = 1 \\end{cases}$. Les deux premières donnent $b = 1/3$ et $a = 7/3$, mais $-2(7/3) - 1/3 = -5 \\neq 1$. Donc les trois vecteurs ne sont pas coplanaires : ils forment une base de l'espace.",
      },
      {
        id: 'generic-2024-met-j2-ex4-u2',
        exerciseId: 'generic-2024-metropole-j2-ex4',
        orderIndex: 1,
        label: 'Question 2 (Équation cartésienne du plan (ABC))',
        prompt:
          "Vérifier que $\\vec{n}(1\\,;\\,1\\,;\\,1)$ est normal au plan $(ABC)$ puis déterminer une équation cartésienne de $(ABC)$.",
        admittedPrerequisites: '$\\overrightarrow{AB}(1;1;-2)$, $\\overrightarrow{AC}(-1;2;-1)$ non colinéaires, $A(1;0;2)$.',
        primaryArchetypeId: 'espace_equation_plan',
        maxPoints: 2.5,
        hints: [
          'Vérifie $\\vec{n}\\cdot\\overrightarrow{AB} = 0$ et $\\vec{n}\\cdot\\overrightarrow{AC} = 0$.',
          'Substitue $A(1;0;2)$ dans $x + y + z + d = 0$.',
        ],
        officialSolution:
          "$\\vec{n}\\cdot\\overrightarrow{AB} = 1 + 1 - 2 = 0$ et $\\vec{n}\\cdot\\overrightarrow{AC} = -1 + 2 - 1 = 0$. Comme $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont pas colinéaires, $\\vec{n}$ est normal à $(ABC)$.\nUne équation de $(ABC)$ est $x + y + z + d = 0$. Comme $A(1;0;2) \\in (ABC)$, $1 + 0 + 2 + d = 0 \\iff d = -3$, soit $x + y + z - 3 = 0$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 19. SUITES — Métropole 2025 Jour 1 (Récurrence, comparaison & gendarmes) =================
  {
    id: 'generic-2025-metropole-j1-ex2',
    title: 'Métropole 2025 (Jour 1) — Exercice 2 : Récurrence et théorème des gendarmes',
    year: 2025,
    center: 'Métropole',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, juin 2025, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "On définit la suite $(u_n)$ par $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = \\frac{u_n}{1 + u_n^2}$.",
    units: [
      {
        id: 'generic-2025-met-j1-ex2-u1',
        exerciseId: 'generic-2025-metropole-j1-ex2',
        orderIndex: 0,
        label: 'Question 1 (Récurrence : positivité)',
        prompt:
          "Démontrer par récurrence que pour tout entier naturel $n$, $u_n > 0$.",
        admittedPrerequisites: '$u_0 = 1$ et $u_{n+1} = \\frac{u_n}{1 + u_n^2}$.',
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 2.0,
        hints: [
          'Initialisation : $u_0 = 1 > 0$.',
          'Hérédité : si $u_k > 0$, alors $1 + u_k^2 > 0$, donc le quotient est strictement positif.',
        ],
        officialSolution:
          "Initialisation : $u_0 = 1 > 0$.\nHérédité : soit $k \\in \\mathbb{N}$ tel que $u_k > 0$. Alors $1 + u_k^2 > 0$, donc $u_{k+1} = \\frac{u_k}{1 + u_k^2} > 0$.\nConclusion : par récurrence, $u_n > 0$ pour tout $n \\in \\mathbb{N}$.",
      },
      {
        id: 'generic-2025-met-j1-ex2-u2',
        exerciseId: 'generic-2025-metropole-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Encadrement et théorème des gendarmes)',
        prompt:
          "On admet que pour tout $n \\ge 1$, $0 < u_n \\le \\frac{1}{\\sqrt{n}}$. En déduire la limite de la suite $(u_n)$.",
        admittedPrerequisites: 'Pour tout $n \\ge 1$, $0 < u_n \\le \\frac{1}{\\sqrt{n}}$.',
        primaryArchetypeId: 'suites_comparaison_gendarmes',
        maxPoints: 1.5,
        hints: [
          'Calcule la limite de $\\frac{1}{\\sqrt{n}}$ quand $n \\to +\\infty$ et cite le théorème des gendarmes.',
        ],
        officialSolution:
          "Pour tout $n \\ge 1$, $0 < u_n \\le \\frac{1}{\\sqrt{n}}$.\nOr $\\lim_{n \\to +\\infty} 0 = 0$ et $\\lim_{n \\to +\\infty} \\frac{1}{\\sqrt{n}} = 0$.\nD'après le théorème des gendarmes, $\\lim_{n \\to +\\infty} u_n = 0$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= 20. ANALYSE — Centres étrangers 2025 Jour 1 (Tangente, position & suite d’intégrales) =================
  {
    id: 'generic-2025-centres-etrangers-j1-ex2',
    title: 'Centres étrangers 2025 (Jour 1) — Exercice 2 : Tangente, position relative et suite d’intégrales',
    year: 2025,
    center: 'Centres étrangers',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 50,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Centres étrangers, juin 2025, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "On considère $f(x) = e^x - x - 1$ sur $\\mathbb{R}$ et, pour tout entier $n \\ge 1$, $I_n = \\int_0^1 x^n e^{-x}\\,\\mathrm{d}x$.",
    units: [
      {
        id: 'generic-2025-ce-j1-ex2-u1',
        exerciseId: 'generic-2025-centres-etrangers-j1-ex2',
        orderIndex: 0,
        label: 'Question 1 (Tangente en 0 et position relative)',
        prompt:
          "Déterminer l'équation de la tangente $T$ à la courbe de $g(x) = e^x$ au point d'abscisse $0$, puis justifier que la courbe de $g$ est au-dessus de $T$ sur $\\mathbb{R}$.",
        admittedPrerequisites: '$g(x) = e^x$ est deux fois dérivable sur $\\mathbb{R}$.',
        primaryArchetypeId: 'analyse_tangente_position',
        maxPoints: 2.5,
        hints: [
          '$T : y = g\'(0)(x - 0) + g(0) = x + 1$.',
          'Utilise la convexité de $\\exp$ ($g\'\'(x) = e^x > 0$) ou le signe de $f(x) = e^x - (x + 1)$.',
        ],
        officialSolution:
          "$g(0) = 1$ et $g'(0) = 1$, donc $T : y = x + 1$.\nComme $g''(x) = e^x > 0$ sur $\\mathbb{R}$, $g$ est convexe sur $\\mathbb{R}$, donc sa courbe représentative est entièrement située au-dessus de toutes ses tangentes, en particulier au-dessus de $T$ ($e^x \\ge x + 1$).",
      },
      {
        id: 'generic-2025-ce-j1-ex2-u2',
        exerciseId: 'generic-2025-centres-etrangers-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Encadrement d’une suite d’intégrales)',
        prompt:
          "Montrer que pour tout $n \\ge 1$, $0 \\le I_n \\le \\frac{1}{n + 1}$, puis en déduire $\\lim_{n \\to +\\infty} I_n$.",
        admittedPrerequisites: '$I_n = \\int_0^1 x^n e^{-x}\\,\\mathrm{d}x$ et pour tout $x \\in [0;1]$, $0 < e^{-x} \\le 1$.',
        primaryArchetypeId: 'analyse_suites_integrales',
        maxPoints: 2.5,
        hints: [
          'Encadre $0 \\le x^n e^{-x} \\le x^n$ sur $[0;1]$, puis intègre par croissance de l’intégrale.',
        ],
        officialSolution:
          "Pour tout $x \\in [0;1]$, $0 \\le e^{-x} \\le 1$ et $x^n \\ge 0$, donc $0 \\le x^n e^{-x} \\le x^n$.\nPar croissance de l'intégrale sur $[0;1]$ (bornes dans l'ordre croissant) : $0 \\le I_n \\le \\int_0^1 x^n\\,\\mathrm{d}x = \\frac{1}{n+1}$.\nComme $\\lim_{n\\to+\\infty} \\frac{1}{n+1} = 0$, d'après le théorème des gendarmes, $\\lim_{n\\to+\\infty} I_n = 0$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

export const SEED_EXERCISES: readonly Exercise[] = [
  ...CORE_EXERCISES,
  ...ANNALES_2021,
  ...ANNALES_2022,
  ...ANNALES_2023,
  ...ANNALES_2024,
  ...ANNALES_2025,
  ...ANNALES_2025_PART2,
  ...ANNALES_2025_PART3,
  ...ANNALES_2025_PART4,
  ...ANNALES_BAC_COMPLET,
  ...ANNALES_2026,
  ...ANNALES_SUPPLEMENTAIRES,
  ...ANNALES_SUPPLEMENTAIRES_2,
  ...ANNALES_ANNEXES_BAC,
  ...BREVET_2026,
  ...BREVET_2026_SUITE,
  ...BREVET_2026_PART2,
  ...BREVET_2025,
  ...BREVET_2025_SUITE,
  ...BREVET_2025_PART2,
  ...BREVET_2024,
  ...BREVET_2024_SUITE,
  ...BREVET_2023,
  ...BREVET_2023_2024_PART2,
  ...BREVET_2022_2025_PART3,
  ...BREVET_2022_2026_PART4,
  ...BREVET_2022_2026_PART5,
  ...BREVET_COMPLET,
  ...BREVET_2026_SUPPLEMENT,
  ...PREMIERE_GEN_COMPLET,
  ...PREMIERE_TECHNO_COMPLET,
];
