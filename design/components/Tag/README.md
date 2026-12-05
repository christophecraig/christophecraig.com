# Tag

Étiquette de technologie ou de thème, en pilule `surface-tint`, texte en CAPITALES de style `label`.

## Ce que le consommateur fournit
- Une liste de libellés en casse normale (« Next.js »). Les CAPITALES viennent du CSS.
- Un `href` si le tag mène à sa page (`/fr/tags/<tag>/`) : `<a class="cc-tag">`. Sinon `<span class="cc-tag">`.
- Les tags sont groupés dans une `<ul class="cc-tags">` (composant TagList).

## Règles
- 1 à 5 tags par carte. Au-delà, on garde les 5 plus significatifs.
- Survol d'un tag cliquable : fond `accent`, texte `ink-inverse`.

## Interdits
- Pas de couleur par technologie (pas de PHP violet ni de React cyan) : tous les tags sont identiques.
