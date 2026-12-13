# Suivi de la refonte

> À tenir à jour à **chaque commit** par l'agent qui travaille sur la refonte. Christophe lit ce fichier pour savoir où on en est.
> Spécification : [`SPEC.md`](SPEC.md). Branche de travail : `refonte`.

## Où on en est

**Étape en cours :** terminée. Recette validée par Christophe le 7 déc. 2026, `refonte` fusionnée dans `master` ([captures de recette](recette/README.md)).
**En attente de Christophe :** réglages nginx ([`nginx.md`](nginx.md)) et éléments non bloquants ci-dessous. Maquettes validées : [captures](maquettes/README.md), [version interactive](https://claude.ai/artifact/WjeDxtfby1XHS8ioyRZ4G1).

## Étapes

Chaque étape marquée ⛔ se termine par une validation de Christophe avant la suivante.

- [x] **1. Textes** ⛔ (validés le 7 déc. 2026) : tous les textes FR et EN dans `docs/refonte/textes/` (hero, bande de preuves, 4 études de cas, offre, façon de travailler, Labo, À propos, CV, pied de page).
- [x] **2. Charte v2** ⛔ (validée le 7 déc. 2026 ; [captures](charte/README.md), [version interactive](https://claude.ai/artifact/GLSL6QL1oQ5DNumj7A7RZM)) : palette, typographies comparées, formes, ombres, animations ; `design/tokens.json` v2.0.0, README, CHANGELOG, `pnpm design:build`.
- [x] **3. Maquettes** ⛔ (validées le 7 déc. 2026 ; accueil = piste C) : accueil (ordinateur et mobile), étude de cas, Offre, À propos, CV, en 2 ou 3 pistes, dans `docs/refonte/maquettes/` (HTML + captures PNG).
- [x] **4. Visuels** ([détail](visuels/README.md)) : captures réelles mises en scène pour Chez Dub!, Apprentis Agris et le carnet NZ ; schémas conservés pour les projets Welogin ; vidéos et photos en emplacements non bloquants.
- [x] **5. Intégration** : composants, pages FR/EN (accueil, projets et 4 études de cas, offre, notes, à propos, CV, 404), retrait des contenus abandonnés (Les Garçons Bouchers, Coinchette, recherche et Fuse.js, Articles), PDF du CV généré au build, redirections des anciennes adresses.
- [x] **6. Technique** : Umami Cloud branché et activé, SEO (titres, descriptions, canonique, hreflang, sitemap), images Open Graph par page, performance relevée.
- [x] **7. Notes** : collection, gabarits (liste, page de note), RSS, section « Notes récentes » de l'accueil à partir de 3 notes, modèle `src/content/notes/_modele.md`. Aucune note rédigée.
- [x] **8. Course à pied** : faisabilité vérifiée (voir plus bas) ; saisie manuelle choisie ; 9 courses reprises de Strava (activités marquées « Course » uniquement) et validées par Christophe, dans `src/data/courses.ts`.
- [x] **9. Recette et mise en ligne** ⛔ (validée le 7 déc. 2026) : relecture indépendante (voir plus bas), `pnpm build`, [captures](recette/README.md), fusion de `refonte` dans `master`. Réglages nginx notés dans [`nginx.md`](nginx.md).

## Questions ouvertes pour Christophe

_Aucune pour l'instant._ Réponses de la recette (7 déc.) dans le journal des décisions.

## À compléter plus tard (non bloquant)

- [ ] Réglages nginx (page 404, redirections 301, cache de `/_astro/`) : voir [`nginx.md`](nginx.md), à faire quand Christophe a accès au serveur
- [ ] État de la bascule PHP 8.5 (au retour de Christophe)
- [ ] Page publique d'un client Welogin avec le plan de salle
- [ ] Photos dans `src/assets/photos/` (`portrait.jpg`, `chez-dub-ecran.jpg`, `portique.jpg`, `course-*.jpg`) : `course-1.jpg` (WAI2K 25 km, photo de Brent Robinson, accord du photographe confirmé), `course-2.jpg` (20 km de Paris, photo achetée par Christophe, pas de crédit) et `course-3.jpg` (marathon de Chinon, photographe inconnu, sans crédit) posées ; seul le crédit WAI2K est affiché sous les photos, FR et EN ; reste le portrait, `chez-dub-ecran.jpg` et `portique.jpg`
- [ ] Témoignage du gérant de Chez Dub!
- [x] Identifiant du site Umami Cloud renseigné (7 déc.) ; statistiques actives dès la mise en ligne
- [ ] Vidéo en boucle du plan de salle (avec la page client)
- [ ] Vidéo ou photo des écrans de Chez Dub!, à filmer sur place
- [ ] Captures de Kindred (application privée)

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
| 2026-12-07 | Étape 1 validée par Christophe | Réponses aux questions ouvertes |
| 2026-12-07 | Chez Dub! présenté comme bar à bière artisanale (plats le midi, planches le soir) ; évolutions faites à la demande du bar | Réponse de Christophe |
| 2026-12-07 | Vue.js chez PMB : introduit via une interface de planning interne de l'équipe de développement | Réponse de Christophe |
| 2026-12-07 | CV : ligne discrète « Aussi pratiqué en entreprise » (Symfony, Slim, CakePHP, MariaDB, GitLab CI, Rundeck/Ansible) ; React Native retiré | Christophe hésitait ; utile pour l'offre de reprise et les mots-clés des recruteurs. Réversible |
| 2026-12-07 | Date « avant fin 2026 » de la bascule PHP non citée | Objectif trop proche ; état réel attendu au retour de Christophe |
| 2026-12-07 | Charte v2.0.0 : fond crème, 5 blocs pastel (un par projet), vert velours + citron pour les moments forts, focus violet | SPEC § 10 ; tous les contrastes texte ≥ 4,5:1, vérifiés au build |
| 2026-12-07 | Titrage Unbounded par défaut (à valider), texte Nunito, 3 polices comparées | Arrondie et présente sans faire enfantin |
| 2026-12-07 | Composants v1 supprimés, 4 composants v2 de base (Button, Tag, CaseCard, Wave) ; les autres viendront avec les maquettes | Les maquettes de l'étape 3 décideront de leur forme |
| 2026-12-07 | Galerie publiée comme page Claude en plus des captures découpées en morceaux | Animations testables sur téléphone ; captures pleine page trop hautes pour l'appli GitHub |
| 2026-12-07 | AGENTS.md : section Design pointée sur la charte v2 | L'ancienne section interdisait les pastels |
| 2026-12-07 | Charte v2 validée : Unbounded, monogramme « bulle » comme logo et favicon, palette telle quelle | Réponses de Christophe |
| 2026-12-07 | Le nom « Christophe Craig » toujours visible à côté du monogramme dans l'en-tête | Demande de Christophe |
| 2026-12-07 | Maquettes : 2 pistes pour l'accueil seulement, une version pour les autres pages (compatible avec les deux) | Le choix structurant est le hero ; 2 ou 3 pistes par page auraient multiplié les captures à relire sur téléphone |
| 2026-12-07 | Visuels des projets en schémas provisoires dans un cadre de navigateur | Les vraies captures arrivent à l'étape 4 |
| 2026-12-07 | CV : mention « Tours » retirée sous Log'in Informatique | Le lieu de l'entreprise n'est pas dans la SPEC |
| 2026-12-07 | Captures mobiles des maquettes en @2x (et non @3x) | Poids du dépôt ; @3x réservé aux captures de projets (SPEC § 11) |
| 2026-12-07 | Pages étude de cas, Offre, À propos et CV validées | Réponse de Christophe |
| 2026-12-07 | Accueil : piste C « Bulles en ordre », fusion de A (titre géant) et B (esthétique des bulles) ; le papier bulle seul est abandonné | Retours de Christophe : A semblait immobile (animation unique trop courte, survol absent sur téléphone), B jolie mais sans utilité |
| 2026-12-07 | Carnet NZ (Labo) : stack relevée dans le dépôt `nz-journal` (JS sans framework, Netlify Functions + Blobs, Leaflet, PWA, sync Coros) | Christophe : vérifier soi-même plutôt que demander |
| 2026-12-07 | Piste C validée, avec retour des bulles au survol (souris) | Demande de Christophe |
| 2026-12-07 | Étape 4 : captures réelles de chezdub.fr, Apprentis Agris et nz-journal.netlify.app, mises en scène sur le pastel du projet (2400 × 1500) | Seuls projets dont le site est public |
| 2026-12-07 | Plan de salle, migration PHP et cartes cadeaux gardent leur schéma SVG | Rien de public à capturer (application privée, code interne) ; plan de salle remplacé quand la page client arrive |
| 2026-12-07 | Vidéos en boucle reportées en « À compléter plus tard » | Pas de source filmable aujourd'hui (page client absente, écrans Chez Dub! à filmer sur place) |
| 2026-12-07 | Tailwind et PostCSS retirés : CSS repris tel quel des maquettes validées, sur les variables de la charte | Le préflight de Tailwind aurait modifié le rendu validé ; aucune classe utilitaire n'était utilisée |
| 2026-12-07 | Polices auto-hébergées avec `@fontsource` (Unbounded 600 à 800, Nunito 400 à 800, sous-ensemble latin) | Charte : pas de Google Fonts sur le site |
| 2026-12-07 | Pages minces par langue, une vue partagée par page ; textes FR/EN dans `src/data/` et les études de cas en Markdown (`src/content/projets/`) | Parité FR/EN garantie : une seule mise en page pour les deux langues |
| 2026-12-07 | Adresses EN : `/en/projects/`, `/en/services/`, `/en/about/` ; FR : `/fr/projets/`, `/fr/offre/`, `/fr/a-propos/` ; anciennes adresses (`realisations`, `articles`, `recherche`, `search`) redirigées | Adresses lisibles dans chaque langue, sans liens morts |
| 2026-12-07 | Photos déposées dans `src/assets/photos/` au lieu de `public/images/photos/` (écart avec SPEC § 11) | `astro:assets` ne peut générer les versions allégées que pour les images de `src/` ; la SPEC demande les deux |
| 2026-12-07 | `chez-dub-ecran.jpg` et `portique.jpg` s'affichent seulement une fois déposées ; portrait et courses gardent un emplacement neutre | Des cadres vides en plein milieu d'une étude de cas faisaient chantier ; le portrait et les courses étaient dessinés dans les maquettes |
| 2026-12-07 | Kindred : mention « Projet privé, sans lien » au lieu de « captures uniquement, données floutées » tant qu'aucune capture n'existe | Ne pas annoncer des captures absentes ; à rétablir avec les captures |
| 2026-12-07 | Scènes réelles des Apprentis Agris et du carnet NZ en tête de leur carte du Labo | Visuels de l'étape 4 disponibles |
| 2026-12-07 | CV PDF généré par pdfkit au build (A4, 2 pages, couleurs lues dans `tokens.json`) | Pas de navigateur à installer dans GitHub Actions |
| 2026-12-07 | Espaces fines insécables ajoutées au build dans les pages FR (`integrations/typo-fr.mjs`) | Un « ? » ou un « : » se retrouvait seul en début de ligne |
| 2026-12-07 | Section « On en parle ? » de l'À propos et page optionnelle « Mes outils » non intégrées | Absentes des maquettes validées ; le pied de page porte déjà l'appel au contact |
| 2026-12-07 | Images Open Graph 1200 × 630 générées au build (satori + sharp), une par page et par langue, au pastel de la page ; scène réelle pour Chez Dub! | SPEC § 13 : une vraie image par page |
| 2026-12-07 | Performance relevée : accueil ≈ 230 Ko (dont 143 Ko de polices), LCP < 0,2 s en local ; images en WebP et en différé sous la ligne de flottaison | Pages légères (SPEC § 13), rien à optimiser en urgence |
| 2026-12-07 | Scènes recomposées : cadre du téléphone corrigé (bord droit de 36 px contre 12 px à gauche) | Retour de Christophe : la capture mobile paraissait resserrée |
| 2026-12-07 | Statistiques : Umami Cloud, script chargé seulement quand l'identifiant est renseigné et seulement sur christophecraig.com | Choix de Christophe ; rien ne part depuis les builds locaux ou de prévisualisation |
| 2026-12-07 | Notes : brouillons (`draft: true`) visibles en local seulement ; traduction liée par le même nom de fichier ; image de partage commune aux notes | Christophe relit avant publication (SPEC § 12) |
| 2026-12-07 | Coloration syntaxique désactivée dans le Markdown | Les thèmes Shiki imposent des couleurs hors charte (fond sombre par défaut) |
| 2026-12-07 | Gabarit vérifié avec 3 notes de test temporaires, retirées avant le commit | L'agent ne rédige pas de notes |
| 2026-12-07 | Course à pied : saisie manuelle (`src/data/courses.ts`), pas de synchro automatique | Choix de Christophe après vérification : jetons Strava et Coros impossibles à conserver sur un site statique, contrat Strava restrictif |
| 2026-12-07 | Première liste : les 9 activités Strava marquées « Course », toutes retenues ; course du 8 mars 2026 nommée « Foulées de l'IAE » par Christophe | Pas de sorties d'entraînement (demande de Christophe) ; aucun nom inventé |
| 2026-12-07 | Recette : corrections de la relecture appliquées (focus sur fond velours, 404 non indexée, hreflang seulement quand une traduction existe, alternatives FR/EN dans le sitemap, liens cliquables dans le PDF, typographie française hors code, dénivelé EN « +1,245 m elevation », mots du hero en `span` au lieu de boutons dans le titre) | Rapport du relecteur indépendant, voir plus bas |
| 2026-12-07 | Charte 2.1.0 : token `focus-inverse` (citron) pour l'anneau de focus sur `surface-deep` | Accord de Christophe à la recette ; le violet `focus` y est illisible (1,2:1) |
| 2026-12-07 | Offre : bloc « Disponibilité » gardé tel quel | Choix de Christophe |
| 2026-12-07 | CV : « Je sais avancer sans spécifications : on les définit ensemble » (EN : *we define it together*) | Ajout demandé par Christophe |
| 2026-12-07 | Fusion dans `master` sans attendre nginx ; réglages notés dans `nginx.md` | Christophe n'a pas accès au serveur ce jour-là ; le site marche sans |
| 2026-12-07 | Plan de salle : l'interface optimiste est présentée comme un choix pour un retour instantané, sans aucun délai, ce qui est le résultat dans la plupart des cas ; la place déjà prise devient le cas rare | Précision de Christophe |
| 2026-12-07 | Plan de salle : phrase « une première dans l'entreprise » retirée (FR, EN, documents) | Demande de Christophe |
| 2026-12-07 | Charte 2.1.1 : titre du hero (`display`) réduit de `clamp(44px, 7vw, 104px)` à `clamp(40px, min(5.2vw, 9.5vh), 76px)`, la taille suit aussi la hauteur de la fenêtre. Le premier essai n'avait rien changé (le token n'avait pas été modifié) | Retour de Christophe sur son portable : beaucoup trop gros, ne tenait pas en hauteur |
| 2026-12-07 | Accueil : baseline retirée du dessus du titre ; « Développeur full stack senior, orienté produit. » ouvre le texte d'intro, en gras ; marge du haut du hero réduite (`space-16` → `space-8`) | Christophe : marge trop grande, la ligne tombait comme un cheveu sur la soupe et faisait descendre le titre |
| 2026-12-07 | Hero : plus de retour des bulles au survol à la souris ; le bouton « Remettre le désordre » reste | Demande de Christophe |
| 2026-12-07 | CV : poste chez Web Genius intitulé « Design and Implementation Support », en anglais dans les deux versions | Intitulé exact du poste, donné par Christophe |
| 2026-12-07 | CV strictement du plus récent au plus ancien : le freelance (mi-2025) passe avant Welogin (mi-2022) ; À propos reste chronologique | Choix de Christophe |
| 2026-12-07 | Polices : les 8 fichiers préchargés dès le `<head>`, et page masquée tant qu'ils ne sont pas chargés (3 s au plus, fondu `duration-fast`, rien sans JavaScript) ; cache longue durée de `/_astro/` ajouté à `nginx.md` | Christophe : texte affiché une demi-seconde dans une police de secours, depuis l'étranger. Vérifié avec une connexion simulée (300 ms de latence, 200 Ko/s) : plus aucune image affichée sans les bonnes polices |
| 2026-12-07 | Bouton « Menu » mobile calé à droite (il flottait au milieu à cause du `<nav>` vide) | Vu sur les captures de recette |
| 2026-12-07 | Chronos affichés tels que la montre les a enregistrés, avec la mention « Chronos relevés par ma montre, distances mesurées au GPS » | Les temps officiels peuvent différer de quelques secondes |
| 2026-12-08 | AGENTS.md, en-têtes de SPEC.md et de PROMPT.md mis à jour : refonte terminée, plus de branche `refonte` à suivre | Ces fichiers décrivaient encore une refonte en cours |
| 2026-12-08 | Courses : le tableau devient un panneau velours (seul aplat `surface-deep` de la page À propos, hors pied de page) où chaque course est un dossard pastel épinglé de travers, redressé au survol. Taille selon la distance (20 km et plus sur deux colonnes, chiffre `display`), pastel selon le type (trail forêt, marathon citron, 15 km et plus rose, 10 km ciel, moins lilas), totaux calculés (courses, km, D+) et allure calculée (temps montre ÷ distance GPS). Carrousel horizontal sur mobile | Christophe trouvait le tableau « plat et inintéressant » ; aucun chiffre ajouté qui ne découle des données saisies |
| 2026-12-08 | Jusqu'au 14 décembre 2026 inclus, les agents fusionnent directement dans `master` (règle ajoutée à AGENTS.md) | Christophe n'a pas d'environnement local, seulement son téléphone : il ne voit les changements qu'en production |
| 2026-12-08 | Test d'accessibilité automatique (`pnpm test:a11y`, axe-core WCAG 2.2 A/AA + recalcul des contrastes sur fonds texturés) ajouté au déploiement, qui échoue s'il trouve un problème ; `color-scheme: only light` pour demander aux navigateurs de ne pas assombrir le site | Capture de Christophe sur iPhone : les courses apparaissaient repeintes en sombre, texte illisible. Aucun test ne vérifiait le rendu ; axe seul laissait 121 textes non vérifiés sur À propos |
| 2026-12-08 | Pas de thème sombre (la charte reste inchangée) ; le rendu sombre illisible des courses venait du mode sombre adaptatif de Safari, qui repeint le site | Confirmé par Christophe ; `color-scheme: only light` est en place, son effet sur Safari n'est pas documenté par Apple |
| 2026-12-13 | Le hero « bulles en ordre » est abandonné : nouvelle direction « la reprise » (couture), en maquette dans `docs/refonte/maquettes/reprise.html`, à valider avant de modifier la charte (v3.0.0) puis le site | Christophe : les bulles font enfantin, « audacieux sage » ; seule la piste couture retenue parmi cinq |
| 2026-12-13 | Maquette « la reprise » v2 : tout ce qu'on touche devient un patch cousu (bord surjeté, surpiqûre, fil avec ombre, reflet et trous d'aiguille, toile) ; aiguille animée retirée ; textes d'aide anglais validés | Christophe : « pas encore assez cousu », l'aiguille faisait cheap |
| 2026-12-13 | « La reprise » (couture) abandonnée ; monogramme conservé tel quel ; mood board « matière et toucher » (`docs/refonte/maquettes/moodboard.html`) : 3 directions, A Caresse, B Catalogue 92, C Patchwork, toutes autour du velours qu'on caresse | Christophe : le rendu cousu ne convainc pas ; mots-clés retenus : velours à rebrousse-poil, caresser, tactile, calme luxe, sportswear 90, daim, feutre, patchwork |

## Notes pour les étapes à venir

- **Étape 6, statistiques** : le carnet NZ utilise déjà **GoatCounter** (sans cookie). À ajouter aux options proposées à Christophe (Plausible, Umami, Cloudflare Web Analytics, GoatCounter).
- **Étape 8, course à pied** : le carnet NZ synchronise déjà les courses Coros via le serveur MCP de Coros (OAuth 2.0, `netlify/functions/coros-sync.mjs`, toutes les 30 min, au plus 3 nouvelles courses par passage). Le site est statique (déployé sur un VPS) : il faudra soit une synchro au build, soit réutiliser les données du carnet. Limites à annoncer avant de promettre quoi que ce soit.

## Étape 8 : faisabilité course à pied (vérifiée le 7 déc. 2026)

- **Coros** : pas d'API publique classique. Le carnet NZ passe par le serveur MCP de Coros (OAuth 2.0, `mcp.coros.com`), avec un jeton de renouvellement réécrit après chaque usage dans Netlify Blobs (`netlify/lib/coros.mjs`). Le site est statique et construit par GitHub Actions : il n'a nulle part où garder ce jeton entre deux builds sans un service en plus.
- **Carnet NZ** : expose ses courses en lecture publique (`/api/activities`), mais seulement celles du voyage (2 au 7 déc.). Pas une source durable.
- **Strava** : depuis la mise à jour du contrat API, une application tierce ne peut afficher les données d'un sportif qu'à ce sportif ; le cas « mes propres courses sur mon site » n'est pas tranché officiellement (contrat 2026 sur strava.com/legal/api, discussions sur le forum développeurs). Même problème de jeton de renouvellement que Coros.
- **Saisie manuelle** : un fichier de courses (nom, date, distance, chrono, lien éventuel) et les photos `course-*.jpg`. Aucune dépendance, rien qui casse.

## Relectures par sous-agent

**Étape 1, textes (7 déc. 2026)**. Relecteur indépendant, sur SPEC § 2 à 9. Conclusions et suites :
- Bloquant, corrigé : mention « PHP 7.2 sans mises à jour de sécurité depuis 2020 » retirée (négatif pour Welogin, hors SPEC) ; *introduced Vue.js* ramené à *started using Vue.js*.
- Corrigé : contresens EN du CV (*moved over to production*), intitulés de diplômes EN qui suggéraient un poste de manager, *Expert* remplacé par *Proficient*, « Quatre projets en production » nuancé (migration en cours), description SEO du plan de salle adoucie, triplet répété dans « Ma façon de travailler », anglais retravaillé (*seating plan*, *throw up a surprise*, *Priced on request*…).
- Ajouté : textes de la page optionnelle « Mes outils ».
- Laissé en question pour Christophe : « kit pédagogique » (Apprentis Agris), « depuis la mise en ligne » (Chez Dub!), stack et lien du carnet NZ.
- Aucun mot banni, aucun tiret long, aucune mention de Nike. Tous les blocs de la SPEC sont couverts.

**Étape 9, recette (7 déc. 2026)**. Relecteur indépendant, sur tout le site construit (SPEC, charte, accessibilité, SEO, FR/EN, PDF). Conclusions et suites :
- Bloquant, corrigé : anneau de focus violet illisible sur le pied de page vert (contraste 1,2:1) ; il passe en `accent-inverse` sur les fonds velours. Question posée à Christophe sur l'ajout de la paire dans la charte.
- Corrigé : page 404 avec canonique et hreflang erronés (désormais `noindex`, ni l'un ni l'autre) ; sitemap sans alternatives pour les pages dont l'adresse diffère (projets, offre, à propos) ; liens du PDF non cliquables ; hreflang émis pour une note sans traduction ; espaces fines insérées dans les blocs de code ; « m D+ » en anglais ; mots du hero en boutons dans le `h1`.
- Noté, laissé tel quel : quelques tailles de police en px reprises des maquettes validées ; les notes EN reprennent le nom de fichier FR dans leur adresse (choix de l'étape 7).
- Laissé en question pour Christophe : bloc « Disponibilité » de l'offre, « sans spécifications » du CV, réglages nginx (404 et redirections 301).
- Vérifié sans remarque : textes conformes aux validations, aucun chiffre ni nom inventé, aucune couleur hors tokens, pas de thème sombre, FR et EN complets, liens internes valides, poids des pages.
