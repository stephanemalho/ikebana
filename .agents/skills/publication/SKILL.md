---
name: publication
description: Résumer une modification, guider les vérifications et préparer une publication du site.
---

# Fin de tâche et publication

Avant de conclure, donne un résumé en termes simples, les fichiers principaux touchés, les vérifications effectuées (`lint`, Cypress, build) et leur résultat. Demande au propriétaire de valider le rendu sur ordinateur et mobile. Ne pousse, ne fusionne et ne déploie que si le propriétaire le demande explicitement.

Après une page nouvelle ou substantiellement mise à jour, indique systématiquement :

1. Après déploiement, ouvrir [Google Search Console](https://search.google.com/search-console), sélectionner la propriété du site `https://ohara-chapitre-yvelines-paris.fr` et soumettre le sitemap à l’adresse **`https://ohara-chapitre-yvelines-paris.fr/sitemap.xml`**. Ce site utilise un sitemap XML, pas un fichier `sitemap.txt`.
2. Pour une nouvelle URL, utiliser l’inspection d’URL dans Search Console, coller l’URL canonique complète, lancer le test d’URL publiée puis demander l’indexation si la page est accessible et indexable. La demande n’assure pas une indexation immédiate.
3. Une mise à jour de `lastModified` dans le sitemap est faite dans le dépôt par le workflow page/SEO; la soumission et l’inspection dans Search Console sont des étapes manuelles après déploiement.
4. Si le propriétaire confirme que l’aperçu est correct et demande la publication, explique les étapes simples : envoyer la branche sur GitHub puis fusionner dans `main`; Vercel déploie la production. Vérifie le statut du déploiement avant de dire que le site est en ligne.
