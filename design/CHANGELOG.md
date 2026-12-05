# Changelog — charte « Entre deux rives »

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versions en [SemVer](https://semver.org/lang/fr/) :
MAJEUR quand on retire ou renomme un token, MINEUR quand on ajoute un token ou un composant, CORRECTIF quand on ajuste une valeur ou un texte.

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
