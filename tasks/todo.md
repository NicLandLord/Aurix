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
- [ ] Exécuter le script contre Stripe avec authentification valide
- [ ] Vérifier que les Payment Links répondent correctement

### Revue Stripe

- `node --check scripts/setup-stripe-products.mjs` : OK
- `npm run stripe:setup-products` sans secret : échec attendu avec message clair sur `STRIPE_SECRET_KEY`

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

## Git

- [x] Initialiser un dépôt Git à la racine du projet
- [x] Créer un premier commit propre si la configuration Git locale le permet
- [x] Vérifier l'état du dépôt et préparer la suite pour le branchement Vercel

### Revue Git

- Dépôt Git initialisé sur la branche `main`
- Commit créé : `0f188a2` (`Initial commit`)
- Working tree propre
- Aucun remote configuré pour l'instant
