# christophecraig.com

Site personnel bilingue (FR/EN) construit avec Astro, Tailwind CSS et Markdown.

## Stack

- **Astro 6** — Générateur de site statique (Content Layer API)
- **Tailwind CSS v3** — Styling utilitaire branché sur les tokens de la charte (`src/styles/tokens.css`)
- **Markdown** — Contenu (articles, projets, CV)
- **Fuse.js** — Recherche côté client
- **GitHub Actions** — Déploiement automatique sur VPS

## Développement

```bash
pnpm install
pnpm dev       # Serveur de développement sur localhost:4321
pnpm build     # Build statique dans dist/
pnpm preview   # Prévisualiser le build
```

## Charte graphique

La charte « Entre deux rives » (couleurs, typographie, composants, monogramme) est dans [`design/`](design/README.md). Elle fait autorité pour toute modification visuelle. Les consignes pour les agents IA sont dans [`AGENTS.md`](AGENTS.md).

```bash
pnpm design:build   # Régénère design/tokens.css et design/gallery.html depuis design/tokens.json
```

## Structure

```
src/
├── content.config.ts  # Collections (loaders glob + schémas Zod)
├── content/           # Contenu Markdown (articles, réalisations)
│   ├── articles/      # Articles FR et EN
│   └── realisations/  # Projets FR et EN
├── data/              # CV en Markdown (cv-fr.md, cv-en.md)
├── layouts/           # BaseLayout.astro
├── pages/             # Routes FR et EN
├── components/        # Composants Astro
├── i18n/              # Traductions et utilitaires i18n
└── styles/            # CSS global + Tailwind
```

## Ajouter du contenu

### Article

Créer un fichier dans `src/content/articles/fr/` ou `src/content/articles/en/` :

```markdown
---
title: "Mon article"
description: "Description courte"
date: 2025-01-01
tags: ["tag1", "tag2"]
draft: false
lang: fr
---

Contenu de l'article en Markdown...
```

### Réalisation

Créer un fichier dans `src/content/realisations/fr/` ou `src/content/realisations/en/` :

```markdown
---
title: "Mon projet"
description: "Description du projet"
date: 2025-01-01
tags: ["react", "node"]
url: "https://example.com"
repo: "https://github.com/user/repo"
lang: fr
featured: true
---

Détails du projet...
```

## Déploiement

Le site se déploie automatiquement sur le VPS via GitHub Actions à chaque push sur `main`.

### Secrets GitHub requis

| Secret | Description |
|--------|-------------|
| `VPS_HOST` | IP ou domaine du VPS |
| `VPS_USER` | Utilisateur SSH (ex: `ccraig`) |
| `VPS_PATH` | Chemin sur le VPS (ex: `/home/ccraig/workspace/christophecraig.com`) |
| `SSH_PRIVATE_KEY` | Clé SSH privée pour l'accès au VPS |

### Configuration Nginx

Voir `nginx.conf.example` pour un exemple de configuration Nginx.

## Fonctionnalités

- Bilingue FR/EN avec sélecteur de langue
- Charte « Entre deux rives » (thème clair uniquement, Instrument Sans, monogramme Ondes)
- Recherche côté client (Fuse.js)
- Flux RSS (`/rss.xml`)
- Sitemap automatique
- CV avec bouton téléchargement PDF (impression)
- Apparition discrète des sections au scroll (`cc-reveal`, désactivée avec `prefers-reduced-motion`)
- Design responsive
