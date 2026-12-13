---
name: nouvelle-page
description: Créer une nouvelle page claire, accessible et reliée au reste du site.
---

# Nouvelle page

Avant d’écrire, clarifie le public, l’objectif, les faits disponibles, la date éventuelle, l’URL proposée et les images/droits. Ne fabrique aucune information sur l’école, les cours, les tarifs, les enseignants ou les lieux. Propose un plan et un titre clair si le contenu fourni ne suffit pas.

Pour chaque nouvelle page :

1. Crée une route Next.js avec une structure sémantique (`main`, titres hiérarchisés, paragraphes, listes et liens descriptifs). Vérifie clavier, focus, contrastes et rendu mobile/ordinateur.
2. Ajoute un lien interne pertinent depuis l’accueil ou le hub thématique approprié (navigation, section ou carte). Ajoute aussi des liens contextuels vers les pages liées et un retour clair vers la page parent ou l’accueil. Vérifie les deux sens du parcours et évite les culs-de-sac.
3. Renseigne titre, description, URL canonique et image de partage propres à la page. Ajoute uniquement le JSON-LD correspondant au contenu réellement visible; évite les doublons avec les données globales.
4. Mets à jour `app/sitemap.ts` avec l’URL et une date `lastModified` fidèle à la dernière modification substantielle du contenu. Ne change pas les dates de pages non modifiées et n’utilise pas automatiquement la date du jour à chaque build.
Termine avec les contrôles de `AGENTS.md` et le rappel d’indexation décrit dans `.agents/skills/publication/SKILL.md`.
