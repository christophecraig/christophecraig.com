# SearchInput

Champ de recherche (composant SearchBar du site) : un libellé visible, une loupe et un champ `type="search"`.

## Ce que le consommateur fournit
- Un libellé visible (« Rechercher » / « Search »). Le placeholder ne remplace jamais le libellé.
- Un placeholder qui donne un exemple de recherche, en `ink-muted`.
- La logique de recherche (Fuse.js dans le site). Le composant ne gère que l'apparence.

## Règles
- Fond `surface-raised`, bordure `line-strong` 1px (3:1 minimum), `ink` au survol, anneau `focus` au clavier.
- Largeur maximale de 480px.
- L'icône est la loupe en trait de 1,75px fournie dans la preview, en `ink-muted`. Aucune autre bibliothèque d'icônes.
