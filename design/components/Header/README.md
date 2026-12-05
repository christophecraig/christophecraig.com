# Header

Barre de navigation : monogramme et nom à gauche ; navigation, sélecteur de langue et recherche à droite. Fond `surface`, filet `line` en bas.

## Ce que le consommateur fournit
- Les entrées de navigation (Réalisations, Articles, CV, et Recherche en lien ou en icône loupe), avec `aria-current="page"` sur la page active.
- La langue courante pour le LanguageSwitcher.

## Règles
- Le monogramme fait 32px, en SVG via `<img>` (`design/assets/monogramme/cc-ondes.svg` une fois validé), avec `alt=""` car le nom est écrit à côté.
- La page active est soulignée en `accent` (2px), le survol passe le texte en `accent`.
- Sous 640px, la navigation passe dans un menu (bouton `ghost` « Menu »). Les mêmes styles s'appliquent dans le panneau.
- Le Header n'est **pas** collant (pas de `position: sticky`) et n'a pas d'ombre.
- Plus de bouton de thème clair/sombre : `ThemeToggle` est supprimé.
