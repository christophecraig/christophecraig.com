# ProjectCard

Carte d'une réalisation : image 16:9, surtitre, titre, résumé et tags. Toute la carte est cliquable.

## Ce que le consommateur fournit
- `title` (h3), une `description` d'une à deux phrases, `tags` (1 à 5) et le `slug` de destination.
- Le surtitre « Type · Année » (« Site vitrine · 2025 ») dans `cc-card__eyebrow`.
- `image` facultative : une capture du projet en 16:9 dans `cc-card__media`. Sans image, la zone reste en `surface-tint`. On ne met jamais d'image de remplacement générique.
- Les liens `url` ou `repo` vont sur la page de détail, pas sur la carte (une seule cible cliquable par carte).

## Règles
- Grille de 2 colonnes au-delà de 768px, 1 colonne en dessous, gap `space-6`.
- Survol : déplacement de -2px, `shadow-hover`, bordure `line-strong` et titre en `accent`, en `duration-base`.
- Le titre est un `<h3>` sous le `<h2>` de section.

## Interdits
- Pas de bordure de couleur à gauche, pas de badge « Nouveau », pas d'emoji.
