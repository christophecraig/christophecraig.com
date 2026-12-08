# Spécification de la refonte de christophecraig.com

> Version 1.0 · 7 décembre 2026 · Validée par Christophe.
> Source : l'audit marketing et recrutement rédigé avec Christophe ([document d'audit](https://claude.ai/artifact/2WchoZEipRysYsY8hfobvy)) et ses réponses à une cinquantaine de questions.
> **Ce fichier fait autorité pour la refonte.** Il remplace la charte « Entre deux rives » (ancienne v1.0.3 de `design/`), abandonnée à la demande explicite de Christophe ; `design/` contient désormais la charte v2.
> Refonte terminée et fusionnée dans `master` le 7 décembre 2026. Décisions et éléments restant à fournir : [`SUIVI.md`](SUIVI.md).

---

## 1. Objectifs

1. **Signal indirect dans une négociation interne.** Christophe est salarié chez Log'in Informatique (éditeur de Welogin). Quiconque découvre le site, sa direction comprise, doit comprendre qu'il a de la valeur sur le marché. Le site ne dit jamais « je cherche un poste ».
2. **Convaincre des recruteurs** : éditeurs SaaS / produit, startups et scale-ups, entreprises anglophones en remote (NZ, Australie, UK). Postes visés : développeur full stack senior, développeur produit.
3. **Trouver des clients freelance** : TPE et commerces locaux, PME et startups. Petits projets et refontes, le soir et le week-end, sur devis.
4. **Avoir un espace à soi** : notes de blog, parcours, course à pied.

Ouverture aux opportunités : **discrète**, par exemple « Ouvert aux échanges » dans le pied de page.

## 2. Ce que chaque lecteur doit trouver

| Lecteur | Ce qu'il cherche en 10 secondes | Ce que le site lui montre |
| --- | --- | --- |
| Direction Welogin | Sa valeur, s'il pourrait partir | Son travail Welogin raconté comme des réussites, un niveau senior, l'ouverture discrète |
| Recruteur SaaS / startup | Intitulé, séniorité, impact, localisation | « Développeur full stack senior, orienté produit », études de cas, Tours ou remote |
| Recruteur anglophone remote | Anglais réel, autonomie | Site complet en anglais, 2 ans vécus et travaillés en Nouvelle-Zélande |
| Client TPE | « Peut-il faire mon site, et comment le joindre ? » | Une offre claire, Chez Dub! en exemple, un email visible |
| PME / startup avec une refonte | « Sait-il reprendre notre vieux code ? » | Études de cas migration PHP et cartes cadeaux, une méthode |

## 3. Profil : faits vérifiés

N'utiliser que ces faits. **Ne jamais inventer de chiffre, de client, de résultat ou de témoignage.** Un fait manquant devient une question pour Christophe dans `SUIVI.md`.

- Christophe Craig, basé à Tours. Dans le web depuis 2015. Email : `contact@christophecraig.com`. [LinkedIn](https://www.linkedin.com/in/christophecraig), [GitHub](https://github.com/christophecraig).
- Positionnement : **développeur full stack senior, orienté produit** (« le dev qui pense produit »).
- Ce qui le distingue : il s'en sort sans specs ni cadrage ; legacy, migrations et refontes (« j'adore ça ») ; il touche aussi au matériel (portiques, tripodes) ; un œil design et intégration hérité de ses débuts de web concepteur.
- Langues : français natif, anglais courant (2 ans en Nouvelle-Zélande, dont un poste chez Web Genius).
- Parcours :
  - **Log'in Informatique, éditeur de Welogin** (mi-2022 → aujourd'hui), développeur web. Welogin est un logiciel de billetterie et de gestion pour le tourisme et la culture. Chiffres publics de [welogin.fr](https://www.welogin.fr/) : plus de 350 clients, plus de 950 points de vente équipés, plus de 240 sites de vente en ligne.
  - **Freelance, auto-entrepreneur** (mi-2025 → aujourd'hui), en parallèle du salariat.
  - **Design and Implementation Support · Web Genius, Nouvelle-Zélande** (début 2021 → mi-2022 ; intitulé exact du poste, gardé en anglais dans les deux langues) : marketing web pour petites entreprises locales ; CSS, JavaScript, retouche photo.
  - **PMB Services, apprentissage** (2015 → 2019) : web concepteur (maquettes, intégration, Vue.js), puis développeur (PHP, MySQL, JS, Node.js).
  - **Formation** : CESI Alternance, titres RNCP Web Concepteur (2015-2017) et Responsable en Ingénierie des Logiciels (2017-2019).
- Rôle réel chez Welogin : incidents et serveurs, refonte et portage de legacy, intégrations complexes (contrôle d'accès, paiement, facturation), estimations et cadrage, grosses features, corrections de bugs. Il propose des choix techniques qui sont adoptés. Il répond parfois à des clients quand personne d'autre ne le fait.
- Résultats citables : plusieurs dizaines de milliers de lignes de code mort supprimées (une seule merge request a retiré 60 fichiers inutilisés) ; migration de jQuery vers JavaScript natif ; moins d'incidents et de bugs ; traitements plus rapides (cartes cadeaux, voir 4.3).
- Contrôle d'accès : référent des installations sur site (portiques, tripodes) chez les clients, et du support associé.
- Facturation électronique (Factur-X, Chorus Pro, e-reporting) : conception technique, développement, veille réglementaire, dans un cadre réglementaire encore mouvant. **À présenter de façon neutre**, sans évoquer la gestion du projet. Pas d'étude de cas dédiée, une ligne de CV.

## 4. Études de cas (4)

Trame commune : **contexte · problème · ce que j'ai fait · résultat · stack**. Rédigées du point de vue produit et utilisateur, avec des faits.

### 4.1 Refonte du plan de salle de la boutique en ligne (Welogin)
- Le grand public choisit et réserve sa place sur un plan de salle, dans la boutique en ligne d'un client Welogin. En production.
- Christophe a conçu et développé le front : React, Next.js, [Konva](https://konvajs.org/) (canvas).
- Cadre : refonte du plan de salle de la vente en ligne, dans le cadre de la nouvelle boutique en ligne Welogin (V3). Ne présenter que du positif sur le logiciel (demande de Christophe, 7 déc. 2026).
- Solution : une interface optimiste, pour un retour instantané, sans aucun délai : la place est marquée réservée dès le clic, ce qui est le résultat dans la plupart des cas ; plus rarement (place déjà prise entre-temps), le plan se met à jour et le visiteur est prévenu.
- Visuels : capture et vidéo d'une page publique d'un client. **La page sera fournie au retour de vacances de Christophe : prévoir un emplacement, ne pas bloquer.**

### 4.2 Migration PHP 7.2 → PHP 8.5 (Welogin)
- Christophe pilote la migration d'un SaaS utilisé par plus de 350 clients.
- Deux branches maintenues en parallèle (7.2 et 8.5). De nouveaux serveurs n'ont que PHP 8.5 ; les clients y basculent progressivement, et certains sont déjà en production. Validation préalable sur des bases de test ; des surprises restent possibles selon les configurations.
- Objectif : tous les clients en 8.5 avant fin 2026. **L'état réel sera précisé au retour de Christophe : formuler sans affirmer que c'est terminé.**

### 4.3 Cartes cadeaux et service de commandes (Welogin)
- Reprise d'une branche ouverte depuis près d'un an, très en retard sur le reste du code. Elle était pensée pour la vente au comptoir uniquement ; Christophe l'a adaptée à la vente en ligne.
- Il a revu la structure (migrations non encore appliquées en production) et déplacé la logique vers **WePanier**, le service Laravel qui valide les commandes, au lieu de l'application historique en PHP 7.
- Il a migré des scripts lancés par cron, mal versionnés, vers un autre service : traitements beaucoup plus rapides, moins de charge, moins d'appels, et prise en charge de l'expiration d'autres types de produits dans les paniers.
- Front et back de bout en bout. En production : des cartes ont été vendues et utilisées.
- **Ne jamais dénigrer le travail des collègues qui ont commencé la branche.**

### 4.4 Chez Dub! (freelance)
- Bar. CMS sur mesure Strapi (MySQL) qui alimente le site public (Vue.js) et l'application des écrans du bar (Next.js).
- En production, utilisé tous les jours. Le bar gère ses contenus seul.
- Christophe a aussi fait l'hébergement et l'infrastructure (VPS, Nginx, pm2).
- Site : [chezdub.fr](https://chezdub.fr). Témoignage du gérant à venir (emplacement prévu).

## 5. Offre freelance

Trois cartes, formulées côté client, **sur devis, sans tarif affiché**, avec la mention honnête « créneaux limités, en parallèle de mon poste » :

| Offre | Pour qui | Ce que le client obtient | Preuve |
| --- | --- | --- | --- |
| Un site qui vend | Commerces, artisans, bars, restaurants | Site vitrine et vente en ligne qu'il met à jour seul | Chez Dub! |
| Des outils sur mesure pour commerces | Commerces avec un besoin précis | Écrans d'affichage, back-office, outils de caisse ou de stock | Chez Dub!, outils du magasin de ses parents |
| Reprise et refonte d'applications | PME et startups | Une vieille application modernisée par étapes | Migration PHP, cartes cadeaux |

Référencement local : la page Offre cible « développeur web Tours » (titre, description).

## 6. Façon de travailler et IA

Section « Ma façon de travailler » en 4 étapes : cadrer le besoin avec les métiers, spécifier, construire (avec l'IA, sous contrôle), livrer et transmettre.

L'IA est présentée de façon **pragmatique**, dans cette section seulement. Pas de section dédiée, pas de badge. Faits validés par Christophe :
- Usage quotidien depuis 2024. Outils essayés notamment : Gemini, Mistral, Grok, Mammouth AI, Qwen Code, Claude Code, Codex, OpenCode, Pi. Utilisation de n8n pour des automatisations et des intégrations dans un bot Telegram.
- Usages : comprendre du code historique, migrations et refactoring, tests et documentation, prototypage rapide, et surtout **rédaction de spécifications en amont** pour cadrer le périmètre, les limites et l'attendu avant de lancer un agent.
- Qualité : specs précises avant l'agent, tests automatisés, l'architecture et les choix clés restent les siens.
- Éditeur : Zed.

Texte de départ (à polir, sans ajouter de faits) :

> J'utilise l'IA au quotidien depuis 2024 ; j'ai notamment essayé Gemini, Mistral, Grok, Mammouth AI, Qwen Code, Claude Code, Codex, OpenCode et Pi, et j'utilise n8n pour des automatisations, dont un bot Telegram. Elle m'aide à comprendre du code historique, à préparer des migrations, à écrire tests et documentation, et à prototyper vite. Avant de la laisser écrire, je rédige une spécification précise : périmètre, limites, résultat attendu. L'architecture et les choix structurants restent les miens, et les tests automatisés vérifient le reste. Je livre plus vite, avec le même niveau d'exigence.

Page optionnelle « Mes outils » (/uses) : Zed, Claude Code, Git, Docker, et le fait qu'il gère certains de ses projets perso depuis un iPhone.

## 7. Règles éditoriales

- **Vouvoiement** du visiteur, texte à la **première personne** (« je »).
- Ton direct, avec un peu d'humour, jamais forcé.
- Des faits partout plutôt que des adjectifs.
- À bannir : « passionné », « développeur augmenté », « solutions innovantes », « n'hésitez pas », les énumérations systématiques par trois, les tirets longs en cascade, toute formule qui sonne générée.
- **Rien de négatif sur Welogin, les collègues, le support ou la gestion de projet.** Les difficultés se racontent comme des contraintes gérées.
- Tout le contenu en FR **et** en EN, de qualité égale (pas de traduction mot à mot).
- Pas de référence à Nike ni à la chaussure sur le site.

## 8. Architecture

Navigation : **Projets · Offre · Notes · À propos · CV**, plus le sélecteur FR/EN. La recherche disparaît.

### Accueil, de haut en bas
1. **Hero** : titre très gros et une interaction signature. Pistes de titre à tester en maquette :
   - « Je transforme le code que personne n'ose toucher en produit qui avance. »
   - « Développeur full stack senior. Je pense produit avant de penser code. »
   - « Des applications qui servent vraiment, du comptoir au code. »

   Sous-titre : « Depuis 2015, je conçois et modernise des applications web, de la billetterie utilisée par plus de 350 structures aux outils sur mesure de commerces de quartier. Basé à Tours, je travaille en français et en anglais. » Boutons : « M'écrire » (mailto) et « Voir mon CV ».
2. **Bande de preuves** : depuis 2015 dans le web ; plus de 350 clients sur le SaaS que je développe ; FR / EN, 2 ans en Nouvelle-Zélande ; du code jusqu'au portique installé.
3. **Études de cas** : les 4 de la section 4.
4. **Ce que je peux faire pour vous** : les 3 offres.
5. **Ma façon de travailler** (section 6).
6. **Labo**, plus discret :
   - Les Apprentis Agris : mission freelance en équipe (un designer intégrateur, un chef de projet) ; Christophe développeur WordPress : plugin sur mesure, recherche à facettes, custom post types, droits par profil. [Site](https://apprentisagris.demainjeseraipaysan.fr).
   - Kindred : arbre généalogique privé reconstitué à partir d'exports GEDCOM dispersés sur plusieurs sites (SolidJS, Supabase, Resend). **Captures uniquement, aucun lien, données personnelles floutées.**
   - Carnet de bord NZ (repo `nz-journal`, Netlify).
   - Outils pour le magasin de ses parents : liste de courses partagée, caisse OSPOS, WooCommerce.
7. **Notes récentes**, affichées seulement à partir de 3 notes publiées.
8. **Pied de page** : « Un projet, une refonte, un poste ? Écrivez-moi. », email, LinkedIn, GitHub, RSS, « Ouvert aux échanges ».

### Autres pages
- **Projets** : liste et page par étude de cas.
- **Offre** : les 3 offres en détail, la méthode, le contact.
- **Notes** : remplace « Articles ».
- **À propos** : photo, parcours France ↔ Nouvelle-Zélande (qui appuie l'anglais), bloc course à pied (courses, chronos, photos ; une petite carte ou une page dédiée).
- **CV** : contenu réécrit (section 9), PDF téléchargeable.

### À retirer
Les Garçons Bouchers (abandonné), Coinchette, la page Recherche (et Fuse.js s'il ne sert plus), la page Articles vide.

## 9. CV

- Intitulé : « Développeur full stack senior, orienté produit ».
- « Log'in Informatique, éditeur de Welogin ». PHP 7.2 → **8.5** (et non 8.2).
- Lignes Welogin (verbe + contexte + résultat) :
  - Pilote la migration de PHP 7.2 vers PHP 8.5 d'un SaaS utilisé par plus de 350 clients : deux branches maintenues en parallèle, bascule progressive des clients en production.
  - Refonte du plan de salle de la vente en ligne pour la nouvelle boutique (V3) : front conçu et développé en React, Next.js et Konva, utilisé par le grand public ; retour instantané au choix de place (interface optimiste).
  - Repris une branche cartes cadeaux ouverte depuis près d'un an, adaptée à la vente en ligne et livrée en production ; logique déplacée vers le service de commandes en Laravel et scripts cron migrés : moins d'appels, traitements plus rapides.
  - Conçu et développé la facturation électronique (Factur-X, Chorus Pro) dans un cadre réglementaire encore mouvant.
  - Référent des installations de contrôle d'accès (portiques, tripodes) chez les clients, et du support associé.
  - Intervient sur les incidents de production et les serveurs ; plusieurs dizaines de milliers de lignes de code mort supprimées ; migration de jQuery vers JavaScript natif.
- Freelance (mi-2025 → aujourd'hui) : Chez Dub!, Les Apprentis Agris.
- Compétences en trois niveaux, chapeautés par « je choisis la techno selon le projet et l'existant » :
  - Je maîtrise : PHP / Laravel, React / Next.js, Astro, Docker, Nginx, CI.
  - J'utilise volontiers : TypeScript, SolidJS, Node.js, Elixir.
  - J'explore : Go, Rust.
- PDF généré au build (FR et EN), et non `window.print()`.

## 10. Design

Repartir de zéro. La nouvelle charte remplace `design/` v1.0.3 : en faire la **v2.0.0** (tokens, README, CHANGELOG, galerie régénérée par `pnpm design:build`).

- **Palette** inspirée de la Nike Air Max 1/97 de Sean Wotherspoon (empeigne en velours côtelé vert forêt, bleu, rose, violet et jaune, semelle crème ; coloris « Light Blue Fury / Lemon Wash ») : fond crème, blocs pastel (vert forêt adouci, bleu clair, rose, lilas, jaune citron), une encre sombre pour le texte. Contraste du texte conforme WCAG AA.
- **Formes** : gros arrondis, ombres douces superposées, effet bulle / « bubblegum » sans excès. Les ondulations de l'empeigne peuvent inspirer des séparateurs.
- **Typographie** : titrage très gros, avec du caractère, plutôt arrondi. Comparer 2 ou 3 polices en maquette. Éviter Inter, Roboto et les polices « par défaut IA ».
- **Animations marquantes** : cartes qui réagissent comme une bulle qu'on presse, apparitions à ressort au défilement, une interaction signature dans le hero. `prefers-reduced-motion` respecté.
- **Thème clair uniquement.**
- Monogramme : libre de proposer une nouvelle identité ; le monogramme « Ondes » n'est plus imposé.
- Accessibilité : focus visible, liens identifiables, HTML sémantique.

## 11. Visuels

- Captures refaites : en haute définition, ordinateur (1440 × 900 @2x) et mobile (390 × 844 @3x), mises en scène dans un cadre de navigateur et de téléphone sur un fond pastel propre à chaque projet, composées pour leur emplacement au lieu d'être recadrées (`object-fit: cover` interdit sur les captures).
- Une vidéo courte en boucle par étude de cas quand c'est pertinent : MP4/WebM, muette, moins de 2 Mo.
- **Photos de Christophe : emplacements vides, ajout plus tard. Rien ne doit bloquer.** Le site affiche un emplacement neutre tant que le fichier n'existe pas, puis la photo dès qu'il est déposé dans `public/images/photos/` :

| Fichier | Photo | Format |
| --- | --- | --- |
| `portrait.jpg` | Christophe, page À propos | Vertical 4:5 |
| `chez-dub-ecran.jpg` | Écran du bar en situation | Horizontal 16:9 |
| `portique.jpg` | Portique ou tripode installé | Horizontal 16:9 |
| `course-1.jpg`, `course-2.jpg`… | Courses à pied | Libre |

  JPG, au moins 2 000 px sur le grand côté ; le site génère les versions allégées (`astro:assets`). Créer le dossier avec un `.gitkeep`.

## 12. Blog : « Notes »

- Notes courtes (un problème, une solution, environ 300 mots), **une par semaine**. Christophe dicte, l'agent met en forme, Christophe relit.
- Rubriques : legacy et refontes, travailler avec l'IA pour de vrai, coulisses de projets, billets d'humeur.
- Premiers sujets :
  1. Deux branches PHP en parallèle : basculer un SaaS vers PHP 8.5, client par client.
  2. L'interface optimiste : le cas du plan de salle de la boutique V3.
  3. Reprendre une branche ouverte depuis un an.
  4. La spécification que j'écris avant de lancer un agent IA.
  5. Ce que l'IA fait mal sur du code historique.
  6. Un CMS pour les écrans d'un bar : Chez Dub!.
  7. Reconstituer un arbre généalogique à partir d'exports GEDCOM dispersés.
  8. Gérer ses projets sans ordinateur, depuis un iPhone.
  9. Pourquoi je ne me présente plus comme l'expert d'un langage.
- L'agent **ne rédige pas de note à la place de Christophe** : il prépare la structure (collection, gabarits, RSS) et peut proposer des plans.

## 13. Technique

- Astro 6, Markdown, pnpm. Bilingue `/fr/` et `/en/` complet.
- Contact : lien mailto `contact@christophecraig.com` et LinkedIn. **Pas de formulaire.**
- Statistiques de visite **sans cookies** : proposer Plausible, Umami ou Cloudflare Web Analytics, et faire choisir Christophe avant de l'installer.
- Bloc course à pied : vérifier d'abord ce que permettent l'API Strava et Coros (Coros est déjà utilisé dans le repo `nz-journal`). Strava est préféré si c'est simple, sinon Coros, sinon saisie manuelle. **Annoncer les limites avant de promettre quoi que ce soit.**
- Performance : pages légères, images optimisées, vidéos chargées en différé.
- SEO : titres et descriptions par page et par langue, balises Open Graph avec une vraie image par page.
- Le déploiement se fait par GitHub Actions sur le VPS à chaque push sur `master` : **travailler sur la branche `refonte`** et ne fusionner qu'après validation de Christophe.

## 14. À compléter plus tard (non bloquant)

La mise en ligne n'attend pas ces éléments ; prévoir leur emplacement.
- État de la bascule PHP 8.5 (au retour de Christophe).
- Page publique d'un client Welogin montrant le plan de salle.
- Photos (section 11).
- Témoignage du gérant de Chez Dub!.
- Choix de l'outil de statistiques.
