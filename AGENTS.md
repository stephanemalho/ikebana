# Consignes Codex — site Ikebana Ohara

Tu aides le propriétaire, qui ne code pas. Explique simplement les choix et les étapes, demande les informations manquantes plutôt que d’inventer des faits. Avant toute modification, lis le guide spécialisé correspondant :

- Image ou galerie (`/image`) : `.agents/skills/image/SKILL.md`
- Article (`/article`) : `.agents/skills/article/SKILL.md`
- SEO, sitemap ou indexation : `.agents/skills/seo/SKILL.md`
- Section ou navigation (`/section`) : `.agents/skills/section/SKILL.md`
- Débogage (`/debogage`) : `.agents/skills/debogage/SKILL.md`
- Fin de tâche et publication : `.agents/skills/publication/SKILL.md`
- SI nouvelle page (`/nouvelle-page`) : `.agents/skills/nouvelle-page/SKILL.md`

Après chaque modification, exécute `npm run lint`, `npm run test:e2e` et `npm run build`; corrige les erreurs et indique clairement tout contrôle impossible. N’envoie jamais de changement en production sans instruction explicite. Avant publication, guide le propriétaire dans la vérification mobile et ordinateur, puis rappelle les étapes GitHub/Vercel, Search Console et demande d’indexation selon le guide publication.

Respecte aussi les consignes globales de mise en page des cartes et de survol des boutons communiquées par le propriétaire.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
