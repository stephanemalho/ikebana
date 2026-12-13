# Site de l’École Ikebana Ohara — Chapitre Yvelines Paris

Ce dépôt contient le site public de l’école. Le propriétaire peut demander à Codex de préparer les modifications, les examiner dans un aperçu, puis les publier via GitHub et Vercel.

## Démarrer sur un nouvel ordinateur

Installer Git, Visual Studio Code et Node.js LTS. Ouvrir ce dossier dans VS Code, puis dans le terminal intégré :

```bash
npm ci
npm run dev
```

Ouvrir http://localhost:3000. Les consignes pour Codex sont dans [AGENTS.md](AGENTS.md), avec les procédures détaillées dans `.agents/skills/`. Le guide des comptes, installations et étapes de reprise est dans [docs/PRISE-EN-MAIN.md](docs/PRISE-EN-MAIN.md).

## Vérifications avant publication

```bash
npm run lint
npm run test:e2e
npm run build
```

Voir le site en local sur ordinateur et mobile avant de fusionner la branche dans `main`. Vercel déploie ensuite la branche de production.

## Outils

- Next.js, React et TypeScript
- npm, avec `package-lock.json` comme fichier de versions de référence
- Cypress pour les contrôles de parcours navigateur
- Vercel pour l’hébergement

Ne jamais ajouter de mot de passe, clé API ou fichier `.env.local` au dépôt. Les valeurs d’environnement de production sont gérées dans Vercel.
