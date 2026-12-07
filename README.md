# christophecraig.com

Site personnel bilingue (FR/EN) de Christophe Craig, construit avec Astro et du Markdown.

## Stack

- **Astro 6** : site statique, Content Layer API, `astro:assets` (images optimisées avec sharp)
- **CSS** : variables de la charte (`design/tokens.css`), composants de référence (`design/components/bundle.css`), styles du site (`src/styles/site.css`). Pas de framework CSS.
- **Polices auto-hébergées** : Unbounded et Nunito via `@fontsource`
- **pdfkit** : CV en PDF généré au build, en français et en anglais
- **GitHub Actions** : déploiement sur le VPS à chaque push sur `master`

## Développement

```bash
pnpm install
pnpm dev            # Serveur de développement sur localhost:4321
pnpm build          # Build statique dans dist/
pnpm preview        # Prévisualiser le build
pnpm design:build   # Régénère design/tokens.css et design/gallery.html depuis design/tokens.json
```

## Charte graphique

La charte v2 « crème, pastel et velours » est dans [`design/`](design/README.md). Elle fait autorité pour toute modification visuelle. Les consignes pour les agents IA sont dans [`AGENTS.md`](AGENTS.md).

## Structure

```
src/
├── pages/fr, pages/en   # Routes, minces : chaque page appelle une vue avec sa langue
├── views/               # Une vue par page (accueil, projets, étude de cas, offre, notes, à propos, CV)
├── components/          # En-tête, pied de page, hero à bulles, cartes, visuels, emplacement photo…
├── layouts/             # BaseLayout.astro (balises SEO, hreflang, menu, apparitions)
├── content/projets/     # Études de cas, un fichier par langue (même nom de fichier = même projet)
├── content/notes/       # Notes de Christophe (fr/, en/)
├── data/                # Textes de l'accueil, de l'offre, de l'à propos, du CV et du SEO (FR et EN)
├── i18n/ui.ts           # Libellés communs et table des routes FR/EN
├── lib/                 # Accès aux collections, génération du PDF du CV
├── assets/              # Scènes et captures des projets ; photos/ pour les photos de Christophe
└── styles/              # global.css (imports) et site.css
integrations/typo-fr.mjs # Espaces fines insécables de la typographie française, appliquées au build
```

## Ajouter du contenu

- **Photo** : déposer le fichier dans `src/assets/photos/` (`portrait.jpg`, `chez-dub-ecran.jpg`, `portique.jpg`, `course-1.jpg`…). Il remplace l'emplacement neutre au build suivant.
- **Note** : un fichier Markdown dans `src/content/notes/fr/` ou `en/` (champs : `lang`, `title`, `description`, `date`, `rubrique`, `draft`).
- **Course à pied** : ajouter une ligne en tête de `src/data/courses.ts` (date, nom, lieu, distance, temps).
- **Étude de cas** : un fichier dans `src/content/projets/fr/` et un dans `en/`, avec le même nom.
