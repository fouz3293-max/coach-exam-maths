# 📦 Patch « Accès Administrateur & Fix Login Bolt »

Ce patch contient toutes les nouveautés à intégrer dans votre projet Bolt sur `https://fouz3293-max-coach-e-8pv0.bolt.host`.

## Contenu du patch

| Catégorie | Fichiers | Rôle |
|-----------|----------|------|
| **Auth admin** | `src/app/api/auth/admin/route.ts` | Route `POST /api/auth/admin` (login admin) |
| **API admin** | `src/app/api/admin/{overview,classes,students,attempts}/route.ts` | Données globales (classes, élèves, copies) |
| **Pages admin** | `src/app/admin/{page,connexion,classes,eleves,copies,vues}/page.tsx` | Interface admin (login, dashboard, classes, élèves, copies, vues) |
| **Layout + Nav** | `src/app/admin/layout.tsx`, `src/components/admin/AdminNav.tsx` | Habillage admin |
| **Corrections login** | `src/lib/auth/session.ts` | `SESSION_SECRET` ne fait plus planter le login en production (fix HTTP 500 Bolt) |
| **Guards** | `src/lib/api/guards.ts` | Ajout du guard `requireAdmin()` |
| **Stockage** | `src/lib/storage/{local-store,supabase-store,index,types}.ts` | Méthodes admin (`authenticateAdmin`, `listAdmins`, `listAll*`, etc.) |
| **Types** | `src/domain/types.ts` | Rôle `Admin` ajouté à `SessionPayload` |
| **Accès admin** | `src/app/api/submissions/[id]/route.ts`, `uploads/[filename]/route.ts` | L'admin contourne les vérifications de propriété élève/prof |

## Identifiants de démo

- **Professeur** : `prof@lycee.fr` / `demo1234`
- **Élève** : `TERM-G1` / `lucas` / `1234`
- **Administrateur** : `admin@lycee.fr` / `admin1234`

## Comment l'appliquer dans Bolt

Votre projet Bolt a été importé par ZIP (pas depuis GitHub), donc le push sur GitHub **ne redéploie pas automatiquement**. Vous devez importer ce patch dans Bolt :

### Méthode A — Recommandée (depuis GitHub, si Bolt est relié au repo)

1. Dans le projet Bolt, allez dans **Settings → Git** et connectez `https://github.com/fouz3293-max/coach-exam-maths.git`
2. Sélectionnez la branche `main`
3. Faites un **Redeploy** depuis le dashboard Bolt

### Méthode B — Importer le patch directement dans Bolt

Si vous ne pouvez pas relier GitHub, importez manuellement les fichiers du patch dans Bolt (onglet fichiers de l'éditeur Bolt) :

1. Ouvrez le fichier `admin-login-patch.patch` (ci-joint)
2. Pour chaque fichier `+` (nouveau) ou modifié dans le patch, créez/éditez le fichier correspondant dans l'éditeur Bolt avec le contenu après `+`
3. Les fichiers à créer (nouveaux) :
   - `src/app/admin/layout.tsx`
   - `src/app/admin/page.tsx`
   - `src/app/admin/connexion/page.tsx`
   - `src/app/admin/classes/page.tsx`
   - `src/app/admin/eleves/page.tsx`
   - `src/app/admin/copies/page.tsx`
   - `src/app/admin/vues/page.tsx`
   - `src/components/admin/AdminNav.tsx`
   - `src/app/api/auth/admin/route.ts`
   - `src/app/api/admin/overview/route.ts`
   - `src/app/api/admin/classes/route.ts`
   - `src/app/api/admin/students/route.ts`
   - `src/app/api/admin/attempts/route.ts`
4. Les fichiers à modifier :
   - `src/lib/auth/session.ts`
   - `src/lib/api/guards.ts`
   - `src/lib/storage/local-store.ts`
   - `src/lib/storage/supabase-store.ts`
   - `src/lib/storage/index.ts`
   - `src/lib/storage/types.ts`
   - `src/domain/types.ts`
   - `src/app/api/submissions/[id]/route.ts`
   - `src/app/api/uploads/[filename]/route.ts`
   - `tests/auth/session.test.ts`

### Après l'import dans Bolt

1. **Redeploy** le projet dans Bolt
2. Testez le login admin sur `https://fouz3293-max-coach-e-8pv0.bolt.host/admin/connexion`
3. Le login prof/élève (qui renvoyait 500) devrait maintenant fonctionner

## Vérifications déjà effectuées (sur le code local)

- ✅ `npx tsc --noEmit` : 0 erreur TypeScript
- ✅ `npx vitest run` : 66/66 tests passés
- ✅ `npx next build` : build de production réussi

Le fichier `admin-login-patch.patch` est disponible ci-joint pour import dans Bolt.
