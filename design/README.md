# Charte graphique — « Entre deux rives »

> Version 1.0.3 · Source de vérité visuelle de christophecraig.com. Historique : [`CHANGELOG.md`](CHANGELOG.md). Référence publiée : [design system sur Claude](https://claude.ai/artifact/F8yZhowZNnZ6EsPKQVa7XU).

Charte de **christophecraig.com**, direction « Entre deux rives ». Un développeur rigoureux qui relie deux mondes : la Loire et le Pacifique, Tours et Aotearoa. L'eau sert de fil conducteur. Le site est **précis, calme et fiable**, et l'histoire personnelle passe par les détails : le monogramme, le fond tuffeau, la signature du Footer.

> **Pour un agent : ce document fait autorité.** Toute valeur de couleur, de taille, d'espacement, de rayon ou de durée vient de `design/tokens.json` (variables CSS dans `design/tokens.css`). Les composants de référence sont dans `design/components/<Nom>/` (README.md pour les règles, preview.html pour le balisage de référence ; vue d’ensemble dans `design/gallery.html`) et leurs styles dans `design/components/bundle.css`. Si une règle manque ici, prendre l'option la plus sobre et le signaler. Ne jamais inventer de valeur.

## Règles non négociables

**TOUJOURS**
- Utiliser uniquement les tokens : `var(--surface)`, `var(--space-6)`, `var(--radius-md)`… Aucune valeur hexadécimale, aucun px arbitraire dans le code des pages.
- Poser le texte en `ink` sur les surfaces claires, le texte secondaire en `ink-muted` et les actions en `accent`.
- Utiliser une seule famille pour tout le texte : `font-sans` (Instrument Sans). `font-mono` est réservée au code.
- Afficher un anneau de focus visible : 2px plein `focus`, décalé de 2px, sur chaque élément interactif.
- Souligner les liens dans le texte.
- Respecter `prefers-reduced-motion` : aucun mouvement quand le réglage est actif.
- Fournir chaque texte en FR **et** en EN (le site est bilingue, sous `/fr/` et `/en/`).

**JAMAIS**
- De thème sombre, de `dark:`, de bouton clair/sombre. Le site est **en clair uniquement**.
- D'autre teinte que celles de `tokens.json` : pas de vert, de jaune, de rose, de violet ni de rouge décoratif, pas de pastels, pas de dégradé.
- De police machine à écrire ou monospace pour les titres ou la navigation (Courier Prime et Special Elite sont **retirées**), pas de curseur qui clignote, pas d'effet de frappe.
- D'Inter, de Roboto ou de police système comme police principale.
- De rayon supérieur à `radius-md` (8px) sur une surface. `radius-pill` sert seulement aux tags et au LanguageSwitcher.
- D'ombre autre que `shadow-hover`, et seulement au survol des cartes.
- De carte avec une bordure de couleur à gauche, d'emoji décoratif, de chiffres-clés gonflés (« 10+ projets »), d'illustration générique ou de photo de banque d'images.
- De texte en `accent-inverse` sur une surface claire, ni de texte en `surface-tint`.

## Identité

### Monogramme
Le monogramme **CC** est symbolique : deux C qui évoquent l'eau et les deux rives. Trois pistes sont dans `design/assets/monogramme/`. La piste **validée** est **Ondes** (`cc-ondes.svg`) : deux C concentriques, comme des ronds dans l'eau, lisibles dès 16px. C'est la seule utilisée dans le site ; les deux autres sont archivées.
- Encre unique : `ink` (#0F2A44), déjà intégrée au SVG. Ne pas le recolorer, ne pas l'inverser sur un fond clair, ne pas ajouter de contour ou d'ombre.
- Tailles : 16px (favicon), 32px (Header), 56px (Hero), 96px et plus (CV imprimé, cartes de visite).
- Zone de protection : la moitié de la largeur du monogramme, sur tous les côtés.
- Le nom « Christophe Craig » se compose en `font-sans` 600 à côté du monogramme, jamais à l'intérieur.

### Signature
Le Footer porte la mention « Tours ⇄ Aotearoa », identique en FR et en EN. C'est le seul endroit où le concept est dit en toutes lettres. Ne pas le répéter ailleurs dans l'interface : Christophe est basé à Tours, et la Nouvelle-Zélande reste un détail d'identité (pas d'accroche, de titre ni de chapô qui la mentionne).

## Fondations visuelles

### Couleur
Une palette de bleus sur un blanc pierre. Les noms de marque sont entre guillemets, les noms de tokens entre accents graves.

| Rôle | Token | Valeur | Nom |
|---|---|---|---|
| Fond de page | `surface` | #F7F5F0 | « Tuffeau » |
| Cartes, champs | `surface-raised` | #FFFFFF | « Papier » |
| Section mise en avant, tags | `surface-tint` | #DCEBF2 | « Glacier » |
| Code, survol ghost | `surface-soft` | #EDF3F6 | « Écume claire » |
| Footer | `surface-inverse` | #0F2A44 | « Nuit » |
| Texte | `ink` | #0F2A44 | « Nuit » |
| Texte secondaire | `ink-muted` | #4A5560 | « Ardoise » |
| Action | `accent` | #2F6690 | « Loire » |
| Action survolée | `accent-strong` | #1F4E74 | « Loire profonde » |
| Lien sur fond Nuit | `accent-inverse` | #9CC3DA | « Pacifique » |

Proportions sur une page : environ 80 % `surface` et `surface-raised`, 15 % `ink` (le texte), moins de 5 % `accent`. Au plus une section `surface-tint` par page. `surface-inverse` est réservé au Footer.

Contrastes vérifiés (WCAG 2) : `ink` 12:1 à 14,6:1, `ink-muted` 6,2:1 minimum, `accent` 5:1 minimum sur toutes les surfaces claires. `ink-inverse` 13,4:1 et `accent-inverse` 7,8:1 sur `surface-inverse`. `line-strong` atteint au moins 3,7:1 pour les bordures de contrôles. `line` est décoratif (moins de 3:1) et ne porte jamais d'information.

### Typographie
- **Instrument Sans** (Google Fonts, graisses 400, 500 et 600) pour tout le texte. C'est une grotesque de tradition suisse, nette et un peu plus singulière qu'Inter.
- **JetBrains Mono** 400 pour le code uniquement.
- Échelle : `display` 64px (Hero), `h1` 44px, `h2` 30px, `h3` 21px, `lead` 20px, `body` 17px, `small` 14px, `label` 12px en CAPITALES, `button` 15px, `code` 15px. Les détails sont dans `tokens.json` → `type`.
- Les titres sont en 600 avec un interlettrage négatif (de -0,01em à -0,03em). Le texte courant est en 400, l'emphase en `body-strong` (600). **Pas d'italique** : seules les versions droites d'Instrument Sans sont chargées, et le navigateur fabriquerait un faux italique penché, moins net et moins lisible. Pour distinguer une information secondaire (dates, métadonnées, légendes), utiliser `ink-muted` en caractères droits.
- Longueur de ligne maximale : `measure` (68ch).
- Sous 640px : `display` passe à 44px/48px et `h1` à 32px/36px.

### Espacement et mise en page
- Grille de 4px : `space-1` (4px) à `space-24` (96px). Aucune autre valeur.
- Conteneur `container` de 1120px, centré. Marges latérales de `space-4` sur mobile et `space-8` au-delà de 640px.
- Entre deux sections : `space-24` sur desktop, `space-16` sur mobile.
- Grilles de cartes : 2 colonnes au-delà de 768px, 1 en dessous, gap `space-6`.
- Mise en page alignée à gauche. Pas de texte centré, sauf une ligne isolée.

### Formes, filets et ombres
- Rayons : `radius-sm` (4px) pour les contrôles, `radius-md` (8px) pour les surfaces, `radius-pill` pour les tags.
- La structure passe par des filets 1px en `line` (séparateurs, bordures de carte), pas par des ombres.
- `shadow-hover` sert uniquement au survol des cartes.

### Mouvement
Des micro-interactions, rien qui bouge seul :
- Couleurs (liens, boutons, tags) : `duration-fast` (150ms), `ease-out`.
- Survol de carte : -2px + `shadow-hover`, en `duration-base` (250ms).
- Apparition au scroll : classe `cc-reveal` (opacité 0→1, translation de 8px→0, 250ms), déclenchée une seule fois par un IntersectionObserver. Seulement sur les sections, jamais élément par élément en cascade.
- Avec `prefers-reduced-motion: reduce` : tout est instantané et immobile.

### Images
- Uniquement des captures réelles des projets (format 16:9) et les photos personnelles de Christophe s'il en fournit. Pas d'image de banque, pas d'illustration générée.
- Sans image, la zone média d'une carte reste vide en `surface-tint`.
- Aucun filtre de couleur, aucun duotone.

### Iconographie
- Pas de bibliothèque d'icônes. Seules icônes autorisées : la loupe (SearchInput, trait de 1,75px, `currentColor`) et la flèche texte « → » des boutons `ghost`.
- Si une nouvelle icône devient indispensable, elle suit le même style : trait de 1,75px, extrémités arrondies, grille de 20px, sans remplissage. Il faut la signaler.
- Pas d'emoji dans l'interface. Pas de drapeaux pour les langues.

## Ton et contenu
- La première personne et le vouvoiement implicite : « Je conçois… », « Me contacter ». Pas de tutoiement du visiteur.
- Des phrases courtes et factuelles, sans superlatifs (« passionné », « expert ») ni jargon marketing.
- La casse de phrase partout : « Projets à la une », pas « Projets À La Une ». Les CAPITALES viennent seulement du CSS (`label`).
- Dates en toutes lettres selon la langue : « 12 mars 2026 », « 12 March 2026 ».
- Exemples de ton : « Développeur web full stack basé à Tours. Je conçois des applications fiables. » · « Toutes les réalisations → » · « 4 min de lecture ».

## Composants
Les composants de référence sont en HTML et CSS pur, avec le préfixe de classe `cc-` (à porter en composants Astro dans `src/components/`) :

| Composant | Classe racine | Remplace dans le site actuel |
|---|---|---|
| Button | `cc-btn` + `--primary` / `--secondary` / `--ghost` | boutons `bg-accent-green` |
| Link | `cc-link`, `cc-link--quiet` | `.link-underline` |
| Tag | `cc-tags` > `cc-tag` | `TagList.astro` |
| SearchInput | `cc-field` > `cc-search` > `cc-input` | `SearchBar.astro` |
| ProjectCard | `cc-card` | `ProjectCard.astro`, `.card-hover` |
| ArticleCard | `cc-card cc-card--article` | `ArticleCard.astro` |
| SectionHeading | `cc-section-heading` | titres de section de `index.astro` |
| Header | `cc-header` | `Header.astro` |
| LanguageSwitcher | `cc-lang` | `LanguageSwitcher.astro` |
| Hero | `cc-hero` | Hero de `index.astro` |
| Prose | `cc-prose` | classe `prose` de Tailwind Typography |
| Footer | `cc-footer` | `Footer.astro` |

Supprimés sans remplacement : `ThemeToggle.astro`, `ScrollLoader.astro` (s'il anime l'arrivée), `.cursor-blink` et `animate-blink`.

## Intégration dans le repo (Astro + Tailwind 3)
1. Copier `design/tokens.css` dans `src/styles/tokens.css` (ne jamais le modifier à la main : il est généré depuis `design/tokens.json`) et l'importer en premier dans `global.css`.
2. Remplacer l'import Google Fonts par Instrument Sans (400, 500, 600) et JetBrains Mono (400).
3. Dans `tailwind.config.mjs`, remplacer tout `theme.extend.colors` et `fontFamily` par des références aux variables, retirer `darkMode` et ne rien ajouter d'autre :
   - `colors`: `surface`, `surface-raised`, `surface-tint`, `surface-soft`, `surface-inverse`, `ink`, `ink-muted`, `ink-inverse`, `accent`, `accent-strong`, `accent-inverse`, `line`, `line-strong` → `var(--<nom>)`
   - `fontFamily`: `sans` → `var(--font-sans)`, `mono` → `var(--font-mono)`
   - `borderRadius`: `sm` → `var(--radius-sm)`, `md` → `var(--radius-md)`, `full` → `var(--radius-pill)`
   - `spacing` : garder l'échelle Tailwind (même grille de 4px : `p-6` = 24px = `space-6`). N'utiliser que les pas 1, 2, 3, 4, 6, 8, 12, 16 et 24.
4. Supprimer toutes les classes `dark:` et toute référence à `accent-green`, `accent-yellow`, `accent-rose`, `accent-cyan`, `font-typewriter`, `bg-light`, `bg-dark`, `text-light` et `text-dark`.

## Vérification avant livraison (agents)
- [ ] `grep -rE "#[0-9a-fA-F]{3,8}" src/` ne renvoie que `tokens.css`.
- [ ] Aucune occurrence de `dark:`, `typewriter`, `Courier`, `accent-green`, `cursor-blink`.
- [ ] Une seule famille de texte (`font-sans`) et la mono uniquement dans le code.
- [ ] Un seul bouton `primary` par écran, un seul `h1` par page.
- [ ] Le focus clavier est visible partout, y compris dans le Footer.
- [ ] Les pages FR et EN sont toutes deux à jour.
- [ ] Rendu vérifié à 375px et à 1280px.
