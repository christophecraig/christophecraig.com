# Études de cas

Trame commune : contexte · problème · ce que j'ai fait · résultat · stack.
Pour chaque étude : la **carte** (accueil et liste des projets), puis la **page** complète.

Libellés de la trame :

| FR | EN |
| --- | --- |
| Contexte | Context |
| Le problème | The problem |
| Ce que j'ai fait | What I did |
| Résultat | Outcome |
| Stack | Stack |
| Voir le site | Visit the site |
| Projet suivant | Next project |

---

## 4.1 Refonte du plan de salle de la boutique en ligne (Welogin)

### Carte

- **FR** · Titre : Refondre le plan de salle de la boutique en ligne · Accroche : Dans le cadre de la nouvelle boutique en ligne Welogin (V3), la refonte du plan de salle de la vente en ligne. · Étiquettes : React, Next.js, Konva
- **EN** · Title: Rebuilding the seating plan for the online shop · Summary: Part of Welogin's new online shop (V3): a rebuild of the seating plan for online sales. · Tags: React, Next.js, Konva

### Page (FR)

**Refondre le plan de salle de la boutique en ligne**

*Welogin · Front-end · En production*

[Emplacement : capture et vidéo courte de la page publique d'un client Welogin, à fournir par Christophe.]

**Contexte**
Welogin, édité par Log'in Informatique, est un logiciel de billetterie et de gestion pour le tourisme et la culture : plus de 350 clients, plus de 950 points de vente équipés, plus de 240 sites de vente en ligne. Welogin a développé une nouvelle version de sa boutique en ligne, la V3.

**Le problème**
Dans le cadre de cette nouvelle boutique, le plan de salle de la vente en ligne était à refaire : c'est là que le grand public choisit sa place et la réserve directement dans la boutique en ligne d'un client.

**Ce que j'ai fait**
J'ai fait la refonte du plan de salle pour la vente en ligne. J'ai conçu et développé le front en React et Next.js, avec un plan dessiné en canvas grâce à Konva. J'ai choisi une interface optimiste, pour un retour instantané : la place passe en « réservée » dès le clic, sans aucun délai. Dans la plupart des cas, c'est exactement ce qui se passe, et le visiteur n'attend jamais. Si, plus rarement, quelqu'un d'autre a pris la place entre-temps, le plan se met à jour et le visiteur est prévenu. À ma connaissance, c'était une première dans l'entreprise.

**Résultat**
Le nouveau plan de salle est en production dans la boutique V3, utilisé par le grand public sur la boutique en ligne d'un client. Chaque clic a un retour instantané, et le cas plus rare de la place déjà prise est traité proprement.

**Stack**
React · Next.js · Konva (canvas) · API Laravel existante

### Page (EN)

**Rebuilding the seating plan for the online shop**

*Welogin · Front end · In production*

[Placeholder: screenshot and short video of a Welogin customer's public page, to be supplied by Christophe.]

**Context**
Welogin, built by Log'in Informatique, is ticketing and management software for tourism and culture: more than 350 customers, more than 950 points of sale and more than 240 online shops. Welogin built a new version of its online shop, V3.

**The problem**
As part of the new shop, the online sales seating plan needed rebuilding: it's where members of the public choose a seat and book it straight from a customer's online shop.

**What I did**
I rebuilt the seating plan for online sales. I designed and built the front end in React and Next.js, drawing the plan on a canvas with Konva. I chose an optimistic interface for instant feedback: the seat shows as booked the moment you click, with no delay at all. In most cases that's exactly what happens, so the visitor never waits. In the rarer case where someone else took the seat in the meantime, the plan updates and the visitor is told. As far as I know, it was a first at the company.

**Outcome**
The new seating plan is live in the V3 shop, used by the public on a customer's online shop. Every click gets instant feedback, and the rarer case of a seat that's already gone is handled cleanly.

**Stack**
React · Next.js · Konva (canvas) · existing Laravel API

---

## 4.2 Migration PHP 7.2 → PHP 8.5 (Welogin)

### Carte

- **FR** · Titre : Faire passer un SaaS de PHP 7.2 à PHP 8.5 · Accroche : Une migration client par client, sans grand soir, sur un logiciel utilisé par plus de 350 clients. · Étiquettes : PHP, migration, serveurs
- **EN** · Title: Moving a SaaS product from PHP 7.2 to PHP 8.5 · Summary: A customer-by-customer migration, with no big-bang switchover, on software used by more than 350 customers. · Tags: PHP, migration, servers

### Page (FR)

**Faire passer un SaaS de PHP 7.2 à PHP 8.5**

*Welogin · Back-end et serveurs · Bascule en cours*

**Contexte**
Welogin tourne historiquement en PHP 7.2. Je pilote sa migration vers PHP 8.5.

**Le problème**
Plus de 350 clients utilisent le logiciel, chacun avec ses données et sa configuration. Les bases de test permettent de valider beaucoup de choses en amont, mais une configuration particulière peut toujours réserver une surprise.

**Ce que j'ai fait**
Deux branches sont maintenues en parallèle, l'une en 7.2, l'autre en 8.5. De nouveaux serveurs ne disposent que de PHP 8.5, et les clients y basculent progressivement, après validation sur des bases de test.

**Résultat**
Des clients tournent déjà en PHP 8.5 en production, et la bascule se poursuit.
[Emplacement : état de la bascule à préciser par Christophe à son retour.]

**Stack**
PHP 7.2 · PHP 8.5 · Git (deux branches maintenues) · nouveaux serveurs PHP 8.5

### Page (EN)

**Moving a SaaS product from PHP 7.2 to PHP 8.5**

*Welogin · Back end and servers · Migration in progress*

**Context**
Welogin has historically run on PHP 7.2. I'm leading its migration to PHP 8.5.

**The problem**
More than 350 customers use the software, each with their own data and configuration. Test databases catch a lot up front, but an unusual configuration can always throw up a surprise.

**What I did**
Two branches are maintained side by side, one on 7.2 and one on 8.5. New servers run PHP 8.5 only, and customers move over to them gradually, after validation on test databases.

**Outcome**
Some customers are already running on PHP 8.5 in production, and the migration continues.
[Placeholder: current status to be confirmed by Christophe.]

**Stack**
PHP 7.2 · PHP 8.5 · Git (two maintained branches) · new PHP 8.5 servers

---

## 4.3 Cartes cadeaux et service de commandes (Welogin)

### Carte

- **FR** · Titre : Des cartes cadeaux, du comptoir à la boutique en ligne · Accroche : Une branche ouverte depuis près d'un an, reprise, adaptée à la vente en ligne et livrée en production. · Étiquettes : Laravel, PHP, front et back
- **EN** · Title: Gift cards, from the counter to the online shop · Summary: A branch that had been open for almost a year, picked up, adapted for online sales and shipped to production. · Tags: Laravel, PHP, full stack

### Page (FR)

**Des cartes cadeaux, du comptoir à la boutique en ligne**

*Welogin · Front et back · En production*

**Contexte**
Une fonctionnalité de cartes cadeaux existait dans une branche ouverte depuis près d'un an. Elle avait été pensée pour la vente au comptoir. Entre-temps, le reste du code avait beaucoup avancé.

**Le problème**
Il fallait remettre la branche à niveau par rapport au code actuel, puis l'adapter à la vente en ligne, qui n'était pas prévue au départ. Autour, plusieurs traitements tournaient encore dans des scripts lancés par cron, dont le versionnage restait à structurer.

**Ce que j'ai fait**
Les migrations de base de données n'étaient pas encore appliquées en production : j'en ai profité pour revoir la structure. J'ai déplacé la logique vers WePanier, le service Laravel qui valide les commandes, plutôt que de la laisser dans l'application historique en PHP 7. J'ai aussi migré les scripts cron vers un autre service. J'ai mené le tout de bout en bout, front et back.

**Résultat**
Les cartes cadeaux sont en production : des cartes ont été vendues et utilisées. Les traitements sont beaucoup plus rapides, avec moins de charge et moins d'appels, et l'expiration d'autres types de produits dans les paniers est désormais prise en charge.

**Stack**
Laravel (WePanier) · PHP · migration de scripts cron · front et back

### Page (EN)

**Gift cards, from the counter to the online shop**

*Welogin · Full stack · In production*

**Context**
A gift card feature lived in a branch that had been open for almost a year. It had been designed for over-the-counter sales only. Meanwhile, the rest of the codebase had moved on considerably.

**The problem**
The branch had to be brought up to date with the current code, then adapted for online sales, which weren't part of the original plan. Around it, several jobs still ran as cron scripts whose version control still needed sorting out.

**What I did**
The database migrations hadn't been applied in production yet, so I took the opportunity to rework the structure. I moved the logic into WePanier, the Laravel service that validates orders, rather than leaving it in the legacy PHP 7 application. I also moved the cron scripts to a separate service. I carried the whole thing end to end, front and back.

**Outcome**
Gift cards are live: cards have been sold and redeemed. Processing is much faster, with less load and fewer calls, and expiry is now handled for other product types sitting in baskets too.

**Stack**
Laravel (WePanier) · PHP · cron script migration · front and back end

---

## 4.4 Chez Dub! (freelance)

### Carte

- **FR** · Titre : Chez Dub! : le bar à bière qui gère ses écrans tout seul · Accroche : Un CMS sur mesure qui alimente à la fois le site du bar et ses écrans. · Étiquettes : Strapi, Vue.js, Next.js
- **EN** · Title: Chez Dub!: a craft beer bar that runs its own screens · Summary: A custom CMS that powers both the bar's website and the screens in the bar. · Tags: Strapi, Vue.js, Next.js

### Page (FR)

**Chez Dub! : le bar à bière qui gère ses écrans tout seul**

*Freelance · CMS, site et écrans · En production*

[Emplacement : photo `chez-dub-ecran.jpg`, écran du bar en situation.]

**Contexte**
Chez Dub! est un bar à bière artisanale, qui sert aussi à manger : plats du jour et burgers le midi, tenders, frites et planches apéro le soir. Il a un site public, et des écrans dans la salle.

**Le problème**
Deux supports à alimenter avec les mêmes contenus : le site et les écrans. L'objectif : que le bar les mette à jour seul, depuis un seul endroit.

**Ce que j'ai fait**
J'ai construit un CMS sur mesure avec Strapi (MySQL). Le site public, en Vue.js, et l'application des écrans, en Next.js, lisent tous les deux ses contenus. Je me suis aussi occupé de l'hébergement et de l'infrastructure : un VPS, Nginx et pm2.

**Résultat**
Tout est en production et sert tous les jours. Depuis la mise en ligne, le bar gère ses contenus seul, sans passer par moi. Quand il a eu besoin de nouvelles fonctionnalités, je les ai ajoutées à sa demande.

[Emplacement : témoignage du gérant de Chez Dub!, à venir.]

**Stack**
Strapi · MySQL · Vue.js · Next.js · VPS · Nginx · pm2

Lien : [chezdub.fr](https://chezdub.fr)

### Page (EN)

**Chez Dub!: a craft beer bar that runs its own screens**

*Freelance · CMS, website and screens · In production*

[Placeholder: photo `chez-dub-ecran.jpg`, one of the bar's screens in use.]

**Context**
Chez Dub! is a craft beer bar that also serves food: daily specials and burgers at lunchtime, tenders, chips and sharing boards in the evening. It has a public website, and screens in the bar itself.

**The problem**
Two things to keep up to date with the same content: the website and the screens. The goal: let the bar update everything itself, from one place.

**What I did**
I built a custom CMS with Strapi (MySQL). The public website, in Vue.js, and the screen app, in Next.js, both read from it. I also handled hosting and infrastructure: a VPS, Nginx and pm2.

**Outcome**
Everything is in production and used every day. Since launch, the bar has managed its own content without going through me. When it needed new features, I added them on request.

[Placeholder: testimonial from the manager of Chez Dub!, coming soon.]

**Stack**
Strapi · MySQL · Vue.js · Next.js · VPS · Nginx · pm2

Link: [chezdub.fr](https://chezdub.fr)
