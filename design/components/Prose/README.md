# Prose

Mise en forme du contenu Markdown long : articles, pages de réalisation, CV. Elle remplace la classe `prose` de `@tailwindcss/typography`.

## Ce que le consommateur fournit
- Le HTML rendu depuis le Markdown, dans un `<article class="cc-prose">`.

## Règles
- Largeur maximale `measure` (68ch).
- `h2` et `h3` reprennent les styles de titre. Il n'y a jamais de `h1` dans le contenu : le titre de page est rendu par le layout.
- Blocs de code en `font-mono` sur `surface-soft`, avec un filet `line` et le rayon `radius-sm`.
- Citations sur fond `surface-soft`, **sans** bordure de couleur à gauche.
