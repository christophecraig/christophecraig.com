# Suivi de la refonte

> À tenir à jour à **chaque commit** par l'agent qui travaille sur la refonte. Christophe lit ce fichier pour savoir où on en est.
> Spécification : [`SPEC.md`](SPEC.md). Branche de travail : `refonte`.

## Où on en est

**Étape en cours :** 1, pas encore commencée.
**En attente de Christophe :** rien.

## Étapes

Chaque étape marquée ⛔ se termine par une validation de Christophe avant la suivante.

- [ ] **1. Textes** ⛔ : tous les textes FR et EN dans `docs/refonte/textes/` (hero, bande de preuves, 4 études de cas, offre, façon de travailler, Labo, À propos, CV, pied de page).
- [ ] **2. Charte v2** ⛔ : palette, typographies comparées, formes, ombres, animations ; `design/tokens.json` v2.0.0, README, CHANGELOG, `pnpm design:build`.
- [ ] **3. Maquettes** ⛔ : accueil (ordinateur et mobile), étude de cas, Offre, À propos, CV, en 2 ou 3 pistes, dans `docs/refonte/maquettes/` (HTML + captures PNG).
- [ ] **4. Visuels** : captures mises en scène, vidéos en boucle, emplacements photos.
- [ ] **5. Intégration** : composants, pages FR/EN, retrait des contenus abandonnés, PDF du CV.
- [ ] **6. Technique** : statistiques sans cookies (outil choisi par Christophe), SEO, Open Graph, performance.
- [ ] **7. Notes** : collection, gabarits, RSS ; la section s'affiche à partir de 3 notes.
- [ ] **8. Course à pied** : faisabilité Strava / Coros vérifiée et annoncée, puis intégration.
- [ ] **9. Recette et mise en ligne** ⛔ : relecture par un agent qui n'a pas produit le travail, `pnpm build`, fusion de `refonte` dans `master`.

## Questions ouvertes pour Christophe

_Aucune pour l'instant._

## À compléter plus tard (non bloquant)

- [ ] État de la bascule PHP 8.5 (au retour de Christophe)
- [ ] Page publique d'un client Welogin avec le plan de salle
- [ ] Photos dans `public/images/photos/` (`portrait.jpg`, `chez-dub-ecran.jpg`, `portique.jpg`, `course-*.jpg`)
- [ ] Témoignage du gérant de Chez Dub!

## Journal des décisions

| Date | Décision | Raison |
| --- | --- | --- |
| 2026-12-07 | Charte « Entre deux rives » abandonnée, nouvelle charte v2 inspirée de la palette Wotherspoon | Demande de Christophe : design trop plat, envie d'audace |
| 2026-12-07 | Les Garçons Bouchers et Coinchette retirés | Projet abandonné / projet secondaire |
| 2026-12-07 | Pas de formulaire de contact : email et LinkedIn | Site statique, gain faible face au spam et à la maintenance |
