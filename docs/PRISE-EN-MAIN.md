# Prise en main et transfert au propriétaire

## Comptes à créer ou à transférer

Le propriétaire doit garder la propriété et les moyens de récupération de chaque compte :

1. **GitHub** : créer un compte avec une adresse durable, activer l’authentification à deux facteurs, puis transférer le dépôt `ikebana` vers son compte ou son organisation. Il peut ensuite inviter le développeur comme collaborateur.
2. **Vercel** : créer l’équipe ou le compte au nom du propriétaire, importer le dépôt GitHub transféré, puis vérifier les variables d’environnement et les paramètres de build. Ajouter le développeur comme membre au besoin.
3. **Domaine** : conserver le compte du registraire au nom du propriétaire. Vérifier les DNS avec le projet Vercel avant le basculement; ne jamais déplacer ou remplacer les enregistrements sans vérifier la configuration cible.
4. **Google Search Console** : ajouter le propriétaire comme propriétaire vérifié de `https://ohara-chapitre-yvelines-paris.fr`. Vérifier l’accès avant de retirer l’ancien compte développeur.
5. **ChatGPT avec Codex** : créer/choisir le compte du propriétaire, ouvrir le dépôt transféré dans Codex et vérifier que les skills du dépôt sont reconnus.

Ne placez aucun mot de passe, clé, code de récupération ou valeur `.env` dans Git, Codex, ce document ou une capture partagée. Les identifiants EmailJS présents dans l’environnement sont à configurer séparément dans Vercel si nécessaire.

## Installer les outils sur son ordinateur

- **Visual Studio Code** : installer l’application officielle. Extensions conseillées : ESLint et Prettier; les extensions ne remplacent pas les vérifications du dépôt.
- **Git** : installer Git pour le système utilisé et configurer le nom et l’adresse associés à GitHub.
- **Node.js 26.13.0 LTS** : installer cette version, indiquée dans `.nvmrc`. `package.json` exige Node `>=26.13.0` et npm `>=11`.
- **npm** : livré avec Node; `package-lock.json` est le lockfile de référence. Ne pas installer pnpm ou yarn pour ce dépôt.
- **Cypress** : installé avec les dépendances du projet. Il sert aux contrôles automatisés; aucune inscription Cypress Cloud n’est nécessaire.
- **Compte GitHub, Vercel et ChatGPT/Codex** : nécessaires aux étapes en ligne et à la publication, pas au lancement local simple.

Après avoir cloné le dépôt dans VS Code, ouvrir le terminal intégré et exécuter :

```bash
npm ci
npm run dev
```

Puis ouvrir http://localhost:3000. Pour arrêter le serveur, revenir au terminal et appuyer sur `Ctrl+C`.

## Demander une modification à Codex

Les skills apparaissent comme commandes dans Codex : `/image`, `/nouvelle-page`, `/article`, `/section`, `/debogage` et `/publication`. Joindre les photos directement à la demande `/image`; préciser la page, ce qu’elles montrent, les noms souhaités et le texte alternatif si connu. Pour un nouvel article ou une page, fournir les faits validés, les liens, l’objectif et les images autorisées.

Codex doit expliquer les changements simplement et lancer automatiquement :

```bash
npm run lint
npm run test:e2e
npm run build
```

Le propriétaire examine ensuite le résumé et l’aperçu local sur mobile et ordinateur. Les changements ne sont publiés qu’après sa demande explicite et sa validation.

## Publier une modification validée

Le parcours recommandé est une branche de travail et une demande de fusion GitHub vers `main`. Après fusion, Vercel déploie la production. Vérifier le statut « Ready » dans Vercel et ouvrir le site public avant d’annoncer la mise en ligne. Ne pas pousser directement sur `main` si la prévisualisation GitHub/Vercel est disponible.

Après la création ou la mise à jour importante d’une page, suivre les étapes Search Console rappelées par Codex dans `.agents/skills/publication/SKILL.md` : envoyer le sitemap XML et inspecter l’URL complète pour demander son indexation.
