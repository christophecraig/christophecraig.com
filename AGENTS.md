# Consignes pour les agents (Claude, Codex, Copilot…)

Site personnel bilingue FR/EN de Christophe Craig : Astro 6, CSS sur les variables de la charte (pas de framework CSS depuis la refonte), contenu en Markdown. Gestionnaire de paquets : **pnpm**. Structure du code : voir [`README.md`](README.md).

## Refonte en cours : à lire en premier

Une refonte complète est lancée (décembre 2026). **[`docs/refonte/SPEC.md`](docs/refonte/SPEC.md) fait autorité sur tout ce qui suit dans ce fichier**, en particulier sur la charte « Entre deux rives », abandonnée à la demande de Christophe et remplacée par la charte v2 de `design/`. L'avancement est dans [`docs/refonte/SUIVI.md`](docs/refonte/SUIVI.md), à mettre à jour à chaque commit. Le prompt de lancement est dans [`docs/refonte/PROMPT.md`](docs/refonte/PROMPT.md). Le travail se fait sur la branche `refonte` : un push sur `master` déploie en production.

Les sections ci-dessous décrivent l'état avant refonte. Elles restent valables pour le processus (build, FR/EN, versionnage de la charte).

## Design : lecture obligatoire avant toute modification visuelle

La charte graphique v2 (« crème, pastel et velours ») est dans [`design/`](design/README.md). **Elle fait autorité**, dans le cadre de `docs/refonte/SPEC.md`. Avant de toucher à un composant, une page ou du CSS :

1. Lire `design/README.md` en entier (en particulier les « Règles non négociables »).
2. Lire `design/components/<Nom>/README.md` du composant concerné et reprendre le balisage de `preview.html`.
3. Prendre toutes les valeurs dans `design/tokens.json` (variables CSS dans `design/tokens.css`). **Ne jamais inventer** de couleur, de taille, d'espacement, de rayon ni de durée.

Résumé des interdits (liste complète dans `design/README.md`) : pas de thème sombre ni de classes `dark:`, pas de couleur hors tokens, pas de texte pastel, pas d'ombre grise, pas d'angle vif sur une surface, pas d'Inter ni de Roboto, pas d'emoji ni de bordure de couleur à gauche, aucune référence à Nike ou à une chaussure.

## Modifier la charte elle-même

- Seulement sur demande explicite de Christophe.
- La source est `design/tokens.json`. Après modification, lancer `pnpm design:build`, qui régénère `design/tokens.css` et `design/gallery.html`. Ne jamais éditer ces deux fichiers à la main.
- Mettre à jour `design/CHANGELOG.md` (SemVer : MAJEUR quand on retire ou renomme un token, MINEUR quand on en ajoute un, CORRECTIF quand on ajuste une valeur) et le numéro de version en tête de `design/README.md`.
- Ne pas modifier les tracés de `design/assets/monogramme/` et ne pas créer de variante sans demande explicite.

## Avant de livrer

- Lancer la checklist « Vérification avant livraison » de `design/README.md`.
- Lancer `pnpm build` sans erreur.
- Mettre à jour les contenus FR **et** EN (`src/data/*.ts`, `src/i18n/ui.ts`, `src/content/*/fr|en`). Les pages de `src/pages/fr` et `src/pages/en` sont minces : elles appellent une vue de `src/views/` avec leur langue.
