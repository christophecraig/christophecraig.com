# Suivi de la refonte

> À tenir à jour à **chaque commit** par l'agent qui travaille sur la refonte. Christophe lit ce fichier pour savoir où on en est.
> Spécification : [`SPEC.md`](SPEC.md). Branche de travail : `refonte`.

## Où on en est

**Étape en cours :** 1 terminée, ⛔ en attente de validation.
**En attente de Christophe :** relire les textes de `docs/refonte/textes/` (commencer par le [README](textes/README.md)) et répondre aux questions ouvertes ci-dessous. L'étape 2 (charte v2) ne commence qu'après votre feu vert.

## Étapes

Chaque étape marquée ⛔ se termine par une validation de Christophe avant la suivante.

- [x] **1. Textes** ⛔ (rédigés, relus par un sous-agent, en attente de validation) : tous les textes FR et EN dans `docs/refonte/textes/` (hero, bande de preuves, 4 études de cas, offre, façon de travailler, Labo, À propos, CV, pied de page).
- [ ] **2. Charte v2** ⛔ : palette, typographies comparées, formes, ombres, animations ; `design/tokens.json` v2.0.0, README, CHANGELOG, `pnpm design:build`.
- [ ] **3. Maquettes** ⛔ : accueil (ordinateur et mobile), étude de cas, Offre, À propos, CV, en 2 ou 3 pistes, dans `docs/refonte/maquettes/` (HTML + captures PNG).
- [ ] **4. Visuels** : captures mises en scène, vidéos en boucle, emplacements photos.
- [ ] **5. Intégration** : composants, pages FR/EN, retrait des contenus abandonnés, PDF du CV.
- [ ] **6. Technique** : statistiques sans cookies (outil choisi par Christophe), SEO, Open Graph, performance.
- [ ] **7. Notes** : collection, gabarits, RSS ; la section s'affiche à partir de 3 notes.
- [ ] **8. Course à pied** : faisabilité Strava / Coros vérifiée et annoncée, puis intégration.
- [ ] **9. Recette et mise en ligne** ⛔ : relecture par un agent qui n'a pas produit le travail, `pnpm build`, fusion de `refonte` dans `master`.

## Questions ouvertes pour Christophe

1. **Carnet de bord NZ** : l'adresse `https://nz-journal.netlify.app` est-elle la bonne ? Quelle stack citer ?
2. **Chez Dub!** : le bar gère-t-il ses contenus seul depuis la mise en ligne ? Peut-on parler de « bar de quartier » ?
3. **Les Apprentis Agris** : la phrase « le kit pédagogique des métiers de l'agriculture » (ancien site) est-elle juste ?
4. **CV** : chez PMB, avez-vous introduit Vue.js ou l'avez-vous adopté ? Faut-il remettre Symfony, Slim, CakePHP, React Native, MariaDB, GitLab CI, Rundeck/Ansible, absents des trois niveaux de compétences ?
5. **Course à pied** : le titre « Quand je ne code pas, je cours » vous va-t-il ?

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
| 2026-12-07 | Étape 1 : textes FR/EN regroupés par section dans `docs/refonte/textes/`, FR puis EN dans chaque fichier | Relecture côte à côte facile sur téléphone |
| 2026-12-07 | Anglais britannique ; nav EN « Projects · Services · Notes · About · CV » | Recruteurs visés en NZ, AU, UK |
| 2026-12-07 | Pas de mention de la fin de support de PHP 7.2 dans l'étude de cas | Relecture : pouvait se lire comme une critique de Welogin |
| 2026-12-07 | « Sans spécifications » formulé comme un goût personnel (« partir d'un besoin encore flou ») | Relecture : risque de lecture comme critique de la gestion de projet |
| 2026-12-07 | Titre du hero : piste A, « Je transforme le code que personne n'ose toucher en produit qui avance. » | Réponse de Christophe |
| 2026-12-07 | Anglais britannique confirmé | Réponse de Christophe |
| 2026-12-07 | Carnet de bord NZ affiché avec lien public | Réponse de Christophe |
| 2026-12-07 | Outils du magasin : OSPOS et WooCommerce forkés de logiciels libres (installation, configuration, code, maintenance) ; liste de courses retirée | Réponse de Christophe |
| 2026-12-07 | Date « avant fin 2026 » de la bascule PHP non citée | Objectif trop proche ; état réel attendu au retour de Christophe |

## Relectures par sous-agent

**Étape 1, textes (7 déc. 2026)**. Relecteur indépendant, sur SPEC § 2 à 9. Conclusions et suites :
- Bloquant, corrigé : mention « PHP 7.2 sans mises à jour de sécurité depuis 2020 » retirée (négatif pour Welogin, hors SPEC) ; *introduced Vue.js* ramené à *started using Vue.js*.
- Corrigé : contresens EN du CV (*moved over to production*), intitulés de diplômes EN qui suggéraient un poste de manager, *Expert* remplacé par *Proficient*, « Quatre projets en production » nuancé (migration en cours), description SEO du plan de salle adoucie, triplet répété dans « Ma façon de travailler », anglais retravaillé (*seating plan*, *throw up a surprise*, *Priced on request*…).
- Ajouté : textes de la page optionnelle « Mes outils ».
- Laissé en question pour Christophe : « kit pédagogique » (Apprentis Agris), « depuis la mise en ligne » (Chez Dub!), stack et lien du carnet NZ.
- Aucun mot banni, aucun tiret long, aucune mention de Nike. Tous les blocs de la SPEC sont couverts.
