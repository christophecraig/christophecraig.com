# Changelog de la charte graphique

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versions en [SemVer](https://semver.org/lang/fr/) :
MAJEUR quand on retire ou renomme un token, MINEUR quand on ajoute un token ou un composant, CORRECTIF quand on ajuste une valeur ou un texte.

## [2.1.2] · 2026-12-17

### Modifié
- Images : la règle « pas d'illustration générée » est retirée à la demande de Christophe. Les illustrations peuvent être dessinées à la main ou générées, y compris par une IA, tant qu'elles suivent la charte. Les images de banque restent exclues.

## [2.1.1] · 2026-12-07

### Modifié
- `display` (titre du hero) : `clamp(44px, 7vw, 104px)` → `clamp(40px, min(5.2vw, 9.5vh), 76px)`. Trop gros sur un ordinateur portable, où il ne tenait pas en hauteur (retour de Christophe après la mise en ligne). La taille suit désormais aussi la hauteur de la fenêtre.

## [2.1.0] · 2026-12-07

Validée par Christophe à la recette.

### Ajouté
- Token `focus-inverse` (#F5EC8E, la valeur de `accent-inverse`) : anneau de focus sur `surface-deep`. Le violet `focus` n'y atteint que 1,2:1. Paire `focus-inverse` / `surface-deep` contrôlée au build.

## [2.0.0] · 2026-12-07

Validée par Christophe : palette, police Unbounded, monogramme « bulle » comme logo et favicon, toujours accompagné du nom.

Nouvelle charte « crème, pastel et velours », qui remplace « Entre deux rives » (SPEC de la refonte, § 10).

### Retiré
- Tous les tokens de couleur v1 (`surface-tint`, `surface-soft`, `surface-inverse`) et la règle « que des bleus ».
- Instrument Sans ; l'ombre unique `shadow-hover`.
- Les 12 composants v1 (`Button`, `Link`, `Tag`, `SearchInput`, `ProjectCard`, `ArticleCard`, `SectionHeading`, `Header`, `LanguageSwitcher`, `Hero`, `Prose`, `Footer`) : ils seront redessinés à l'étape 3.
- Le monogramme Ondes comme identité officielle (fichier conservé, archivé).

### Ajouté
- 18 couleurs : crème, lait, semelle, cinq blocs pastel (forêt, ciel, rose, lilas, citron), velours, encres, citron sur velours, focus violet. Paires de contraste vérifiées au build (`color.pairs`), qui échoue sous le seuil AA.
- Typographie : `--font-display` (Unbounded, recommandée) et Nunito pour le texte ; 3 polices de titrage comparées (`type.candidates`) ; styles `display` et `stat`, tailles fluides.
- Rayons 12, 20, 32 et 48px ; ombres douces superposées teintées de vert (`shadow-sm`, `-md`, `-lg`, `-bubble`, `-press`) ; durées `duration-slow` ; nouvelle famille `easing` (`ease-out`, `ease-spring`, `ease-squish`) ; `space-32`.
- Composants v2 : Button, Tag, CaseCard, Wave, et la classe d'apparition `cc-reveal`.
- Monogramme officiel `cc-bulle.svg` (logo et favicon), toujours accompagné du nom « Christophe Craig ».
- Galerie réécrite : palette et contrastes, typographies comparées, formes, ombres, démonstrations d'animation.

### Modifié
- `name` et `version` de `tokens.json` (version en SemVer).
- `container` passe à 1240px, `measure` à 66ch.

## [1.0.3] — 2026-12-06

### Modifié
- Typographie : la règle « pas d'italique » est désormais justifiée (seules les versions droites d'Instrument Sans sont chargées, donc l'italique serait un faux italique synthétisé) et assortie de l'alternative : `ink-muted` en caractères droits pour les dates et métadonnées.

## [1.0.2] — 2026-12-06

### Modifié
- Ton : l'accroche de référence devient « Développeur web full stack basé à Tours. Je conçois des applications fiables. » La Nouvelle-Zélande reste un détail d'identité, portée par la seule signature du Footer.

## [1.0.1] — 2026-12-06

### Modifié
- Monogramme : la piste **Ondes** (`cc-ondes.svg`) est validée comme monogramme officiel. Ligne d'eau et Deux rives sont archivées et ne sont pas utilisées.

## [1.0.0] — 2026-12-06

### Ajouté
- Direction artistique « Entre deux rives » : site rigoureux et fiable, fil conducteur France ⇄ Nouvelle-Zélande (Loire et Pacifique).
- `tokens.json` : 14 couleurs (thème clair uniquement), typographie Instrument Sans et JetBrains Mono (11 styles), 9 pas d'espacement, 3 rayons, 1 ombre, 2 largeurs, 2 durées.
- `tokens.css` et `gallery.html`, générés par `scripts/build.mjs` (`pnpm design:build`).
- 12 composants de référence (`cc-*`) : Button, Link, Tag, SearchInput, ProjectCard, ArticleCard, SectionHeading, Header, LanguageSwitcher, Hero, Prose, Footer.
- Monogramme CC : 3 pistes (Ondes, Ligne d'eau, Deux rives). **Ondes** est la piste par défaut, en attente de validation.

### Retiré (par rapport au site actuel, à appliquer lors de l'intégration)
- Thème sombre et `ThemeToggle`, police Courier Prime et Special Elite, curseur qui clignote, accent vert `#2D6A4F` et accents pastel jaune, rose et cyan.
