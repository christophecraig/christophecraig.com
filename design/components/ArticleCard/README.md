# ArticleCard

Entrée d'article en liste éditoriale : date et temps de lecture, titre, chapô facultatif. Les entrées sont séparées par un filet, sans boîte.

## Ce que le consommateur fournit
- La date formatée selon la langue (« 12 mars 2026 » / « 12 March 2026 ») et le temps de lecture, dans `cc-card__meta`.
- `title` (h3) et la `description` facultative (une phrase).
- Le lien vers l'article. Toute l'entrée est cliquable.

## Règles
- Toujours en liste verticale, jamais en grille de cartes (c'est ce qui distingue un article d'une réalisation).
- Survol : le filet du haut passe en `ink` et le titre en `accent`. Pas de déplacement.
- La classe s'écrit `cc-card cc-card--article`.
