# Charte graphique v2 : crème, pastel et velours

> Version 2.1.2 · validée par Christophe le 7 décembre 2026, règle des illustrations assouplie le 17 décembre 2026. Source de vérité visuelle de christophecraig.com. Historique : [`CHANGELOG.md`](CHANGELOG.md). Vue d'ensemble : [`gallery.html`](gallery.html) (captures dans [`docs/refonte/charte/`](../docs/refonte/charte/)).
> Remplace la charte « Entre deux rives » (v1.0.3), abandonnée à la demande de Christophe. Cadre : [`docs/refonte/SPEC.md`](../docs/refonte/SPEC.md) § 10.

Un site **joyeux et assumé**, qui reste celui d'un développeur senior. L'image de départ : une basket en velours côtelé, avec une empeigne en pastels (vert forêt, bleu, rose, violet, jaune citron) et une semelle crème. On en garde les couleurs, les coutures, les ondulations et le côté « bulle » ; **jamais la marque** : aucune mention de Nike ni de chaussure sur le site.

> **Pour un agent : ce document fait autorité.** Toute valeur vient de `design/tokens.json` (variables CSS dans `design/tokens.css`, généré). Composants de référence : `design/components/<Nom>/` (README.md pour les règles, preview.html pour le balisage) et `design/components/bundle.css`. Si une règle manque, choisir l'option la plus simple et le signaler. Ne jamais inventer de valeur.

## Règles non négociables

**TOUJOURS**
- N'utiliser que les tokens : `var(--block-sky)`, `var(--space-6)`, `var(--radius-lg)`… Aucune valeur hexadécimale ni px arbitraire dans le code des pages.
- Texte en `ink` sur toutes les surfaces claires et tous les blocs pastel ; en `ink-inverse` sur `surface-deep`.
- Anneau de focus visible : 3px plein `focus` (violet), décalé de 2px, sur chaque élément interactif ; `focus-inverse` (citron) sur `surface-deep`.
- Liens identifiables : soulignés dans le texte, en `accent`.
- Respecter `prefers-reduced-motion` : plus aucun mouvement, tout apparaît directement.
- HTML sémantique, un seul `h1` par page, contenus FR **et** EN.

**JAMAIS**
- De thème sombre, de classe `dark:`, de bouton clair/sombre.
- De texte coloré pastel, ni de texte `accent-inverse` (citron) sur une surface claire.
- De couleur hors `tokens.json`, de dégradé arc-en-ciel, de violet en aplat décoratif (le violet `focus` est réservé au focus).
- D'angle vif sur une surface : le plus petit rayon d'une surface est `radius-sm` (12px).
- D'ombre grise ou noire : toutes les ombres sont teintées de vert (tokens `shadow-*`).
- D'Inter, de Roboto, de police système comme police principale, de police machine à écrire, de curseur qui clignote.
- D'emoji, de bordure de couleur à gauche, de capitales espacées en surtitre, de chiffres inventés.
- De capture recadrée par `object-fit: cover`.
- De référence à Nike ou à une chaussure.

## Couleur

| Rôle | Token | Valeur | Nom |
| --- | --- | --- | --- |
| Fond de page | `surface` | #FBF4E4 | Crème |
| Cartes, champs | `surface-raised` | #FFFDF8 | Lait |
| Zones en retrait, code | `surface-sunk` | #F3E7CC | Semelle |
| Bloc projet | `block-forest` | #B9D6BE | Forêt tendre |
| Bloc projet | `block-sky` | #BFE0F5 | Ciel |
| Bloc projet | `block-pink` | #F8C9D9 | Rose |
| Bloc projet | `block-lilac` | #D8CBF2 | Lilas |
| Bloc projet | `block-lemon` | #F5EC8E | Citron |
| Aplat fort | `surface-deep` | #1F4D3A | Velours |
| Texte | `ink` | #1E2420 | Encre |
| Texte secondaire | `ink-muted` | #4F574F | Encre douce |
| Texte sur velours | `ink-inverse` | #FBF4E4 | Crème |
| Action | `accent` / `accent-strong` | #1F4D3A / #143326 | Velours / Velours nuit |
| Action sur velours | `accent-inverse` | #F5EC8E | Citron |
| Filets | `line` / `line-strong` | #E8D9B5 / #7A8279 | Couture / Couture forte |
| Focus | `focus` | #5B3F99 | Violet |
| Focus sur velours | `focus-inverse` | #F5EC8E | Citron |

- **Un pastel par projet**, repris partout où le projet apparaît (carte, page, fond des captures) : plan de salle = ciel, migration PHP = forêt, cartes cadeaux = citron, Chez Dub! = rose, Labo et Offre = lilas.
- Proportions d'une page : environ 60 % crème, 30 % blocs pastel, 10 % velours (pied de page, bande de preuves). Au plus un bloc `surface-deep` en plus du pied de page.
- Texture « velours côtelé » : sur `surface-deep` seulement, de fines rayures verticales à 3,5 % de blanc (`repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0 3px, transparent 3px 9px)`). Jamais derrière un texte de moins de 18px.
- Contrastes : calculés à chaque `pnpm design:build` pour les paires de `color.pairs`, et affichés dans la galerie. Le build échoue si une paire passe sous 4,5:1 (texte) ou 3:1 (bordures, focus). Le texte le plus faible est `ink-muted` sur `block-forest` : 4,78:1.

## Typographie

- **Titrage** : police arrondie, très grosse, interlettrage serré. Trois candidates comparées dans la galerie :
  - **Unbounded**, retenue par Christophe : large, géométrique, arrondie. Présente sans être enfantine.
  - Écartées : Fredoka (trop juvénile), Fraunces Soft (combinaison crème + serif + vert trop vue). Elles restent visibles dans la galerie pour mémoire.
- **Texte courant** : Nunito (400 à 800), arrondie et très lisible.
- **Code** : JetBrains Mono, pour le code uniquement.
- Échelle : `display` jusqu'à 76px (hero seul), `h1` 64px, `h2` 44px, `h3` 22px, `stat` 64px (bande de preuves), `lead` 22px, `body` 18px, `small` 15px, `label` 14px, `button` 17px. Tailles fluides (`clamp`) détaillées dans `tokens.json`.
- Titres en casse de phrase, `text-wrap: balance`, une seule couleur (`ink`, ou `ink-inverse` sur velours). Pas de mot coloré dans un titre.
- Polices : Google Fonts dans la galerie et les maquettes ; **auto-hébergées** sur le site (`@fontsource`), avec `font-display: swap`.

## Formes et ombres

- Rayons : `radius-sm` 12px (champs, code), `radius-md` 20px (cartes du Labo, captures), `radius-lg` 32px (cartes de projet et d'offre), `radius-xl` 48px (grands blocs), `radius-pill` (boutons, étiquettes).
- Ombres douces superposées, teintées de vert : `shadow-sm`, `shadow-md` (repos), `shadow-lg` (survol), `shadow-bubble` (relief de bulle : reflet clair en haut, ombre en bas), `shadow-press` (pressé).
- Séparateur ondulé `cc-wave` entre deux sections de couleurs différentes, au plus deux par page.

## Mouvement

- Durées : `duration-fast` 150ms (couleurs), `duration-base` 320ms (pression), `duration-slow` 700ms (apparitions, hero).
- Courbes : `ease-out` (couleurs), `ease-spring` (relâchement, apparition, léger dépassement), `ease-squish` (écrasement d'une bulle).
- **Bulle pressée** : boutons et cartes s'écrasent (`scale(0.96)` à `0.97`, `shadow-press`) puis rebondissent. Au survol, les cartes montent de 6px et penchent de 0,6°.
- **Apparition à ressort** : `cc-reveal` (opacité 0→1, 32px→0, `scale(0.96)`→1), une fois par section, déclenchée par IntersectionObserver. Le contenu reste lisible sans JavaScript (classe ajoutée seulement si le script tourne).
- **Interaction signature du hero** (piste C validée) : les mots « le code que personne n'ose toucher » sont des bulles pastel en désordre. Touchée, une bulle éclate (`pop`, `ease-squish`) et le mot se remet en place ; sans action, elles éclatent seules à partir de 2,6 s, une toutes les 450 ms. Au survol à la souris, les bulles reviennent ; elles se rangent quand la souris s'en va. Bouton « Remettre le désordre » pour le tactile. Référence : `docs/refonte/maquettes/accueil-c.html`.
- `prefers-reduced-motion: reduce` : durées à 0, aucune transformation.

## Identité

- Monogramme officiel : [`assets/monogramme/cc-bulle.svg`](assets/monogramme/cc-bulle.svg), deux « c » épais qui se chevauchent comme deux bulles, crème et citron sur un carré velours arrondi. C'est le logo et le favicon du site. Lisible de 16px à 160px. Ne pas le recolorer ni le déformer.
- **Le nom « Christophe Craig » reste toujours visible** : dans l'en-tête, le monogramme est suivi du nom en toutes lettres (`font-display`, 600). Le monogramme seul n'est permis que pour le favicon et les très petites tailles.
- Les monogrammes v1 (`cc-ondes.svg`, `cc-ligne-eau.svg`, `cc-deux-rives.svg`) sont archivés et ne sont plus utilisés.

## Images

- Captures en haute définition, mises en scène dans un cadre de navigateur ou de téléphone sur le pastel du projet, composées pour leur emplacement (SPEC § 11).
- Photos de Christophe (`src/assets/photos/`) : emplacement neutre en `surface-sunk` avec un rayon `radius-lg` tant que le fichier n'existe pas.
- Pas d'image de banque. Les illustrations peuvent être dessinées à la main ou générées (par une IA comprise), du moment qu'elles suivent la charte.

## Composants

| Composant | Classe | Rôle |
| --- | --- | --- |
| Button | `cc-btn` + `--primary` / `--secondary` / `--lemon` | Boutons en pilule à relief bulle |
| Tag | `cc-tags` > `cc-tag` | Étiquettes techniques |
| CaseCard | `cc-case` + `--case` | Carte d'étude de cas sur son pastel |
| Wave | `cc-wave` + `--wave` | Séparateur ondulé |
| Reveal | `cc-reveal` / `is-in` | Apparition à ressort |

Les autres (en-tête, hero à bulles, bande de preuves, pied de page, carte d'offre, carte du Labo, emplacement photo) ont été dessinés dans les maquettes (`docs/refonte/maquettes/`) et intégrés dans `src/components/` ; leurs styles sont dans `src/styles/site.css`.

## Modifier la charte

- Seulement sur demande de Christophe. Source : `design/tokens.json`, puis `pnpm design:build` (régénère `tokens.css` et `gallery.html` ; ne jamais les éditer à la main).
- Mettre à jour `CHANGELOG.md` (SemVer : MAJEUR si on retire ou renomme un token, MINEUR si on en ajoute un, CORRECTIF si on ajuste une valeur) et la version en tête de ce fichier.

## Vérification avant livraison (agents)

- [ ] `pnpm design:build` affiche « contrastes conformes ».
- [ ] `grep -rE "#[0-9a-fA-F]{3,8}" src/` ne renvoie que `tokens.css`.
- [ ] Aucune occurrence de `dark:`, `Inter`, `Roboto`, `object-fit: cover` sur une capture.
- [ ] Focus visible partout, liens soulignés dans le texte.
- [ ] Animations coupées avec `prefers-reduced-motion`.
- [ ] Pages FR et EN à jour, rendu vérifié à 390px et à 1440px.
