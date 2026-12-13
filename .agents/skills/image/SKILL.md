---
name: image
description: Ajouter ou remplacer des images du site, notamment dans les galeries.
---

# Ajouter une image

1. Identifie la page ou le thème et range les fichiers sous `public/images/<page-ou-theme>/` (ou `public/assets/` si c’est un asset partagé). Utilise un nom simple, descriptif, sans espaces ni accents.
2. Conserve une version source JPEG ou PNG de bonne qualité pour les métadonnées et usages de partage. Crée une version WebP optimisée pour l’affichage du site. Pour les images affichées à plusieurs tailles, fournis deux tailles WebP (petite et grande) et utilise `srcSet`/`sizes` ou le composant `next/image` avec des tailles adaptées. Ne prétends pas que JPEG/PNG est requis par Google : choisis le format de partage selon les besoins Open Graph et garde un fichier source exploitable.
3. Ne remplace jamais l’original fourni. Vérifie orientation, cadrage, dimensions, poids, qualité visuelle et droits d’utilisation. Ne supprime jamais un asset à cause des références google, une ancienne image référencé sur le web ne doit pas disparaitre alors on garde l'ancienne image disponible.
4. Donne à chaque image informative un texte alternatif bref décrivant ce qui est visible; utilise `alt=""` pour une image purement décorative. Ajoute une légende seulement si elle apporte une information réelle.
5. Mets à jour le composant ou les données de galerie concernés. Pour les images de partage d’une page, renseigne `openGraph.images` et son texte alternatif si approprié.
6. Vérifie l’affichage sur mobile et ordinateur, le chargement, l’absence de débordement et les liens vers les fichiers. Puis suis les vérifications obligatoires de `AGENTS.md`.
