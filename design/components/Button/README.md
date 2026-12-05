# Button

Bouton d'action en trois variantes : `primary`, `secondary` et `ghost`.

## Ce que le consommateur fournit
- Un libellé court (2 à 4 mots), à l'infinitif ou sous forme de nom : « Voir le CV », « Me contacter ».
- `href` pour naviguer (`<a class="cc-btn …">`), sinon un `<button type="button|submit">` pour une action.
- La variante, via une classe parmi `cc-btn--primary`, `cc-btn--secondary` et `cc-btn--ghost`.

## Règles
- Au plus **un `primary` par écran** : c'est l'action principale (Hero : « Voir le CV »).
- `secondary` sert pour l'action alternative, posée à côté d'un `primary`.
- `ghost` sert pour les liens d'action dans une en-tête de section (« Toutes les réalisations → »). La flèche `→` est un caractère texte enveloppé dans `cc-btn__arrow` : pas d'icône SVG.
- Désactivé : attribut `disabled` (ou `aria-disabled="true"` sur un lien).

## Interdits
- Pas de bouton arrondi en pilule, pas de dégradé, pas d'ombre, pas d'icône emoji.
- Pas de libellé en CAPITALES.
- Pas d'autre couleur de fond que `accent` (et `accent-strong` au survol).
