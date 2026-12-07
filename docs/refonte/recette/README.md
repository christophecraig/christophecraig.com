# Recette (étape 9)

Captures du site construit (`pnpm build`, puis `pnpm preview`), prises le 7 décembre 2026 avec Playwright.

- **Ordinateur** : 1440 px de large. **Mobile** : 390 px de large, en @2x.
- Pages longues découpées en morceaux de 1800 px de haut (`-1`, `-2`…), à lire dans l'ordre.
- Pages entières prises en « mouvements réduits » : contenus visibles d'emblée, sans les bulles.
- Le hero animé a ses propres captures : `hero-bulles-*` (bulles en désordre) et `hero-en-ordre-*` (après l'éclatement automatique).

| Page | Ordinateur | Mobile |
| --- | --- | --- |
| Accueil (FR) | `accueil-ordinateur-*.png` | `accueil-mobile-*.png` |
| Hero animé | `hero-bulles-ordinateur.png`, `hero-en-ordre-ordinateur.png` | `hero-bulles-mobile.png`, `hero-en-ordre-mobile.png` |
| Étude de cas Chez Dub! | `projet-chez-dub-ordinateur-*.png` | `projet-chez-dub-mobile-*.png` |
| Offre | `offre-ordinateur-*.png` | `offre-mobile-*.png` |
| À propos (dont les courses) | `a-propos-ordinateur-*.png` | `a-propos-mobile-*.png` |
| CV | `cv-ordinateur-*.png` | `cv-mobile-*.png` |
| Accueil (EN) | | `home-en-mobile-*.png` |

Les cases « Photo à venir » sont les emplacements des photos à déposer dans `src/assets/photos/`.
