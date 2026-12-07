---
lang: fr
path: cartes-cadeaux
order: 3
color: block-lemon
visual: gift
visualAlt: "Schéma d'une carte cadeau ajoutée à un panier en ligne"
org: Welogin
meta: Welogin · Front et back · En production
title: Des cartes cadeaux, du comptoir à la boutique en ligne
hook: Une branche ouverte depuis près d'un an, reprise, adaptée à la vente en ligne et livrée en production.
tags: [Laravel, PHP, Front et back]
seoTitle: Cartes cadeaux et service de commandes
seoDescription: Reprise d'une branche ouverte depuis près d'un an, adaptée à la vente en ligne et livrée en production.
context: "Une fonctionnalité de cartes cadeaux existait dans une branche ouverte depuis près d'un an. Elle avait été pensée pour la vente au comptoir. Entre-temps, le reste du code avait beaucoup avancé."
problem: "Il fallait remettre la branche à niveau par rapport au code actuel, puis l'adapter à la vente en ligne, qui n'était pas prévue au départ. Autour, plusieurs traitements tournaient encore dans des scripts lancés par cron, dont le versionnage restait à structurer."
did: |
  Les migrations de base de données n'étaient pas encore appliquées en production : j'en ai profité pour revoir la structure. J'ai déplacé la logique vers WePanier, le service Laravel qui valide les commandes, plutôt que de la laisser dans l'application historique en PHP 7.

  J'ai aussi migré les scripts cron vers un autre service. J'ai mené le tout de bout en bout, front et back.
result: "Les cartes cadeaux sont en production : des cartes ont été vendues et utilisées. Les traitements sont beaucoup plus rapides, avec moins de charge et moins d'appels, et l'expiration d'autres types de produits dans les paniers est désormais prise en charge."
stack: [Laravel (WePanier), PHP, Migration de scripts cron, Front et back]
---
