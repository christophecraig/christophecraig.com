# Consignes pour les agents (Claude, Codex, Copilot…)

Site personnel bilingue FR/EN de Christophe Craig : Astro 6, CSS sur les variables de la charte (pas de framework CSS depuis la refonte), contenu en Markdown. Gestionnaire de paquets : **pnpm**. Structure du code : voir [`README.md`](README.md).

## Contexte : la refonte de décembre 2026 est terminée

La refonte a été validée par Christophe et fusionnée dans `master` le 7 décembre 2026. Ses documents restent la référence :

- [`docs/refonte/SPEC.md`](docs/refonte/SPEC.md) fait autorité sur le contenu : faits vérifiés sur Christophe (§ 3), positionnement, études de cas, règles éditoriales. **Ne jamais inventer** de chiffre, de client, de résultat ni de témoignage.
- [`docs/refonte/SUIVI.md`](docs/refonte/SUIVI.md) : journal des décisions et liste « À compléter plus tard » (photos, vidéos, réglages nginx…). Y consigner toute nouvelle décision.
- [`docs/refonte/PROMPT.md`](docs/refonte/PROMPT.md) : prompt de lancement, gardé pour l'historique.

Un push sur `master` déploie en production : travailler sur une branche dont le nom dit ce qu'elle contient, sous la forme `type/description-courte` en kebab-case. Jamais de nom généré ou aléatoire (`claude/…`, `codex/…`) ; seules les branches de Dependabot gardent leur nom automatique.

**Jusqu'au 14 décembre 2026 inclus : fusionner directement dans `master`, sans attendre de validation.** Christophe n'a que son téléphone et ne voit les changements qu'une fois en production. Pousser la branche, la fusionner dans `master` et vérifier que le déploiement « Build & Deploy » réussit, après un `pnpm build` sans erreur et la checklist de `design/README.md`. À partir du 15 décembre, retour à la règle normale : la branche seule, la fusion sur demande.

- `feat/` : nouvelle fonctionnalité (`feat/export-pdf`)
- `fix/` : correction de bug (`fix/menu-mobile`)
- `design/` : changement visuel ou de charte (`design/margin-mobile`)
- `content/` : textes, notes, photos, courses (`content/note-migration-php`)
- `docs/` : documentation du dépôt (`docs/fin-refonte`)
- `deps/` : mise à jour de dépendances (`deps/astro-6`)
- `chore/` : build, outillage, configuration (`chore/deploiement`)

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
- Lancer `pnpm test:a11y` (après `pnpm build`) : audit axe-core WCAG 2.2 A/AA, socle du RGAA, sur toutes les pages à 390px et 1440px, contrastes recalculés sur les fonds texturés ou en dégradé, et contrôle du mode sombre forcé. Le même test tourne avant chaque déploiement et le bloque s'il échoue. Il ne remplace pas un audit RGAA complet (navigation au clavier, lecteur d'écran, pertinence des alternatives).
- Mettre à jour les contenus FR **et** EN (`src/data/*.ts`, `src/i18n/ui.ts`, `src/content/*/fr|en`). Les pages de `src/pages/fr` et `src/pages/en` sont minces : elles appellent une vue de `src/views/` avec leur langue.
