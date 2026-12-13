---
name: seo
description: Contrôler ou modifier les métadonnées, le maillage, le sitemap, robots et les données structurées.
---

# Contrôle SEO

- Vérifie titres et descriptions uniques, canonique, Open Graph, URL absolues, liens internes, titres HTML hiérarchisés, textes alternatifs, sitemap et `robots.ts`.
- Le domaine canonique du site est `https://ohara-chapitre-yvelines-paris.fr`. Évite les domaines ou URL de préproduction dans les sorties publiques.
- Le sitemap Next.js est `app/sitemap.ts` et s’expose à `/sitemap.xml` (pas `/sitemap.txt`). Chaque URL doit être canonique; `lastModified` doit refléter une modification réelle et connue. Maintiens aussi `app/robots.ts` cohérent.
- Contrôle JSON-LD dans `app/components/seo/StructuredData.tsx` et les pages concernées. Types, identifiants, adresse, lieux, horaires, personnes, avis et réseaux sociaux doivent être véridiques, cohérents avec le contenu visible et corroborés. N’ajoute pas de balisage trompeur ni de données répétées.
- Une page nouvelle doit être reliée depuis une page pertinente et proposer un chemin de retour; voir `.agents/skills/nouvelle-page/SKILL.md`.
- `llms.txt` peut être envisagé comme fichier d’aide aux crawlers qui le consultent, mais ne le présente pas comme un facteur de classement garanti. Le sitemap et les contrôles Search Console restent prioritaires.

Après modification, exécute les contrôles de `AGENTS.md` et consigne toute vérification SEO manuelle restante.
