# LanguageSwitcher

Sélecteur FR / EN en pilule segmentée : la langue active est remplie en `ink`.

## Ce que le consommateur fournit
- Deux liens vers la même page dans l'autre langue (via `getLocalizedPath`), avec `lang` et `hreflang`.
- `aria-current="true"` sur la langue active.

## Règles
- Toujours FR puis EN, codes en CAPITALES de style `label`.
- Pas de drapeaux.
