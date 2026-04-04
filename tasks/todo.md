- [x] Définir la direction visuelle et la structure éditoriale de la landing page Aurix
- [x] Initialiser une application Next.js compatible Vercel dans le workspace existant
- [x] Construire la page d'accueil responsive avec hero, fonctionnalités, process, pricing et footer
- [x] Vérifier le rendu, la qualité responsive et la build de production
- [x] Déployer en preview sur Vercel et consigner le résultat

## Notes de conception

- Thèse visuelle : interface sombre, haut de gamme et rassurante, avec des accents or/ambre qui évoquent la précision et la valeur.
- Plan de contenu : hero immersif, bénéfices structurés, fonctionnement en 3 étapes, pricing clair, CTA final et footer institutionnel.
- Thèse d'interaction : apparition séquencée du hero, survols lumineux discrets, légers décalages de profondeur sur les sections clés.

## Revue

- `npm run lint` : OK
- `npm run build` : OK
- Vérification locale via `next start` + contrôle HTTP des libellés clés : OK
- Preview Vercel déployée : `https://skill-deploy-ozti9squtt-codex-agent-deploys.vercel.app`

## Tâche Stripe

- [x] Préparer un script idempotent pour créer les produits Stripe Aurix et leurs liens de paiement
- [x] Exécuter le script contre Stripe avec authentification valide
- [x] Vérifier que les Payment Links répondent correctement

### Revue Stripe

- `node --check scripts/setup-stripe-products.mjs` : OK
- `npm run stripe:setup-products` sans secret : échec attendu avec message clair sur `STRIPE_SECRET_KEY`
- Correctif appliqué : normalisation du path Stripe dans `scripts/setup-stripe-products.mjs`
- Exécution réelle en mode `test` : OK
- Payment Links vérifiés : `200`
  - Starter : `https://buy.stripe.com/test_9B6bJ20ha9mm8Lx38X2B200`
  - Professional : `https://buy.stripe.com/test_fZu3cwd3W1TUf9V10P2B201`
  - Enterprise : `https://buy.stripe.com/test_3cIbJ20ha0PQf9V10P2B202`
- Landing page pricing mise à jour : CTA branchés sur les trois liens Stripe test

## Étude de marché Aurix

- [x] Rechercher des sources récentes et fiables sur la taille du marché GRC, sa croissance et ses tendances
- [x] Analyser l'ICP Aurix, les pain points conformité et les personas d'achat ciblés
- [x] Cartographier le paysage concurrentiel avec pricing, forces et faiblesses
- [x] Formaliser le positionnement Aurix et des recommandations go-to-market argumentées
- [x] Rédiger et enregistrer le document `market_research` dans le workspace
- [x] Vérifier le document final, ses sources et sa cohérence stratégique

### Revue Étude de marché

- Document créé : `market_research.md`
- Vérification structurelle : sections marché, ICP, concurrence, positionnement, GTM et sources présentes
- Vérification ciblée : chiffres de taille de marché, concurrents clés et bibliographie présents

## Évolution pricing

- [x] Aligner la landing page Aurix sur les nouvelles specs de pricing
- [x] Mettre à jour les descriptions et livrables des plans dans le script Stripe
- [x] Vérifier le rendu et la cohérence des paliers partout dans le projet

### Revue pricing

- `npm run lint` : OK
- `npm run build` : OK
- `node --check scripts/setup-stripe-products.mjs` : OK
- Pricing aligné entre la landing page et le script Stripe

## Mise à jour framework coverage

- [x] Ajouter `NIS2` à la liste affichée dans le bloc `Framework coverage`

### Revue framework coverage

- Source mise à jour : `src/app/page.tsx`

## Git

- [x] Initialiser un dépôt Git à la racine du projet
- [x] Créer un premier commit propre si la configuration Git locale le permet
- [x] Vérifier l'état du dépôt et préparer la suite pour le branchement Vercel

### Revue Git

- Dépôt Git initialisé sur la branche `main`
- Commit créé : `0f188a2` (`Initial commit`)
- Working tree propre
- Aucun remote configuré pour l'instant

## Prospection Aurix

- [x] Identifier les outils réellement disponibles pour la recherche de prospects, la vérification email et l'envoi
- [x] Constituer une première liste de prospects publics pertinents dans le SaaS, la fintech et la healthtech mid-market
- [x] Rechercher des sociétés "NanoCorp" ou assimilées pertinentes pour Aurix
- [x] Vérifier les emails quand une source fiable le permet
- [x] Préparer les emails de cold outreach personnalisés et le tracking de suivi
- [ ] Exécuter l'envoi si une infrastructure email exploitable est disponible

### Revue prospection

- Document pipeline créé : `aurix_outreach_pipeline.md`
- Tracking CSV créé : `aurix_outreach_pipeline.csv`
- Scripts d'e-mails préparés : `aurix_outreach_emails.md`
- NanoCorp vérifié publiquement : `https://www.nanocorp.so/live` affichait `Companies 0`, `Tasks 0`, `Emails 0` le 3 avril 2026
- Outlook COM accessible localement, mais aucune boîte configurée : `AccountCount=0`
- Conclusion : pipeline prête à envoyer, mais aucun envoi réel possible depuis cet environnement sans compte Outlook ou autre infrastructure mail

## Blog SEO Aurix

- [x] Définir le format de publication des articles et les mots-clés cibles
- [x] Rédiger 5 articles SEO orientés intention forte pour l'ICP Aurix
- [x] Enregistrer les articles en Markdown avec frontmatter prêt à publier
- [x] Vérifier la longueur, la cohérence éditoriale et les CTA vers la tarification

### Revue Blog SEO

- Dossier créé : `content/blog`
- 5 articles enregistrés avec frontmatter SEO, slug, extrait et CTA vers `/#pricing`
- Longueurs vérifiées :
  - `soc-2-compliance-checklist-startups-2025.md` : 1184 mots
  - `iso-27001-vs-soc-2-which-do-you-need.md` : 1189 mots
  - `how-ai-is-transforming-compliance-automation.md` : 1057 mots
- `hipaa-compliance-for-saas-companies-complete-guide.md` : 1072 mots
- `true-cost-of-compliance-and-how-to-cut-it-by-80.md` : 1146 mots
- Index d'accompagnement ajouté : `content/blog/README.md`

## Décision produit

- Direction retenue : commencer par une approche `2 puis 4`, avec une dose initiale de `1`.
- Phase 1 : construire un outil très focalisé sur l'import de documents, le gap analysis IA et le plan de remédiation.
- Phase 1 bis : opérer une partie du service en mode concierge pour accélérer l'apprentissage terrain sans surconstruire trop tôt.
- Phase 2 : faire évoluer Aurix vers une couche IA connectée aux outils existants des clients (Drive, Notion, Jira, GitHub, etc.).
- Rationale : cette trajectoire permet d'aller vite au marché, de valider la valeur sur un use case clair, puis d'ouvrir un chemin scalable et crédible vers les grandes entreprises.

## MVP Web App Aurix

- [x] Phase 1 - Poser la surface applicative initiale de la web app
- [x] Phase Auth - Ajouter un système de compte et protéger le workspace
- [x] Phase 2 - Ajouter le flux de questionnaire et de cadrage d'audit
- [x] Phase 3 - Produire le gap analysis IA et la vue des écarts
- [x] Phase 4 - Générer le plan de remédiation, les exports et la restitution
- [ ] Phase 5 - Ajouter les intégrations cloud et le back-office concierge

### Détail des phases

- Phase 1 : workspace applicatif, navigation, tableau de bord des audits, création d'un audit et structure des états.
- Phase Auth : inscription, connexion, session, déconnexion et contrôle d'accès au workspace.
- Phase 2 : import de documents, sélection des frameworks, métadonnées d'audit, suivi des pièces reçues.
- Phase 3 : moteur d'analyse, scoring, vue des écarts par priorité, contrôles couverts et manquants.
- Phase 4 : plan d'action priorisé, exports partageables, synthèse direction et statut d'avancement.
- Phase 5 : connecteurs Drive / Notion / Jira / GitHub, opérations internes de revue concierge, trajectoire enterprise.

### Revue MVP Web App

- Routes créées : `/workspace`, `/workspace/new`, `/workspace/audits/[slug]`
- Surface phase 1 livrée : dashboard des audits, création de dossier, fiche d'audit de démonstration
- `npm.cmd run lint` : OK
- `npm.cmd run build` : OK
- Vérification HTTP locale après `next start` :
  - `/workspace` : OK
  - `/workspace/new` : OK
  - `/workspace/audits/fintrust-soc2-q2` : OK

### Revue Auth

- Routes créées : `/sign-up`, `/sign-in`, `/auth/sign-up`, `/auth/sign-in`, `/auth/sign-out`
- Protection ajoutée sur le segment `/workspace` via `src/app/workspace/layout.tsx`
- Session ajoutée via cookie HTTP-only signé
- Persistance actuelle : store local `data/auth-store.json`
- Secret supporté : `AURIX_AUTH_SECRET`
- `npm.cmd run lint` : OK
- `npm.cmd run build` : OK
- Vérification HTTP locale du parcours complet :
  - accès anonyme à `/workspace` : redirection vers `/sign-in`
  - inscription : OK
  - accès authentifié au workspace : OK
  - déconnexion : OK
  - accès après déconnexion : redirection vers `/sign-in`
- Limite connue : la persistance actuelle est locale au projet ; pour la production Vercel il faudra migrer vers une base durable ou un fournisseur géré type Clerk / Auth0.

## MVP Produit Réel

- [x] Définir le modèle de données du questionnaire, du scoring et du rapport
- [x] Construire le questionnaire de readiness multi-étapes dans `/workspace/new`
- [x] Ajouter une persistance simple des audits et des réponses en local
- [x] Implémenter le moteur d'analyse avec enrichissement IA et fallback déterministe
- [x] Afficher le dashboard de score, les écarts et les recommandations dans la fiche d'audit
- [x] Ajouter l'export PDF et un partage par e-mail
- [x] Relier le site marketing au flux produit réel
- [x] Vérifier `lint`, `build` et un parcours complet de création d'analyse

### Revue MVP Produit Réel

- Nouvelles routes : `/api/audits`, `/api/audits/[slug]/report`
- Nouveau store local : `data/audit-store.json`
- Questionnaire live livré dans `/workspace/new`
- Rapport live livré dans `/workspace/audits/[slug]`
- Export PDF livré avec `pdf-lib`
- `npm.cmd run lint` : OK
- `npm.cmd run build` : OK
- Vérification locale complète via HTTP sur `next dev` :
  - accès anonyme à `/workspace` : redirection vers `/sign-in`
  - inscription : OK
  - accès authentifié au workspace : OK
  - création d'une analyse via `POST /api/audits` : OK
  - ouverture du rapport `/workspace/audits/[slug]` : OK
- export `/api/audits/[slug]/report` : OK (`application/pdf`, 4220 octets)
- Note de vérification : en `next start` local, le cookie sécurisé de session n'est pas renvoyé en HTTP, ce qui empêche la validation de l'auth en local non-HTTPS ; ce comportement est attendu et ne bloque pas une prod Vercel en HTTPS.

## Compte admin local

- [x] Étendre le modèle utilisateur avec rôle et abonnement
- [x] Créer un compte admin avec le plan `Enterprise`
- [x] Vérifier la présence du compte dans le store local

### Revue compte admin local

- Store auth mis à jour : `src/lib/auth-store.ts`
- Session auth enrichie : `src/lib/auth.ts`
- Badge rôle/abonnement visible dans le header workspace : `src/components/workspace/workspace-shell.tsx`
- Compte créé dans `data/auth-store.json` avec `role=admin` et `subscriptionTier=enterprise`
- `npm.cmd run lint` : OK

## Correctif production workspace

- [x] Corriger la lecture des stores locaux sur filesystem Vercel en lecture seule
- [x] Renvoyer une erreur propre sur les écritures non supportées en prod
- [x] Vérifier `lint`, `build` et le comportement de `/workspace`

### Revue correctif production workspace

- Cause racine identifiée dans les logs Vercel : `GET /workspace` renvoyait `500` avec `Error: EROFS: read-only file...`
- Source du bug : `src/lib/auth-store.ts` et `src/lib/audit-store.ts` tentaient de créer/écrire les fichiers même lors d'une simple lecture
- Correctif appliqué : lecture safe sans écriture implicite ; erreur métier explicite si une écriture locale est tentée sur un déploiement en lecture seule
- Route durcie : `src/app/auth/sign-up/route.ts`
- Route durcie : `src/app/api/audits/route.ts`
- `npm.cmd run lint` : OK
- `npm.cmd run build` : OK
