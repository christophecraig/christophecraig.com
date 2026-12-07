---
lang: fr
path: migration-php
order: 2
color: block-forest
visual: branches
visualAlt: "Schéma de deux branches maintenues en parallèle, 7.2 et 8.5, avec des clients qui passent de l'une à l'autre"
org: Welogin
meta: Welogin · Back-end et serveurs · Bascule en cours
title: Faire passer un SaaS de PHP 7.2 à PHP 8.5
hook: Une migration client par client, sans grand soir, sur un logiciel utilisé par plus de 350 clients.
tags: [PHP, Migration, Serveurs]
seoTitle: Migration de PHP 7.2 à PHP 8.5
seoDescription: Basculer un SaaS utilisé par plus de 350 clients vers PHP 8.5, client par client, avec deux branches en parallèle.
context: Welogin tourne historiquement en PHP 7.2. Je pilote sa migration vers PHP 8.5.
problem: "Plus de 350 clients utilisent le logiciel, chacun avec ses données et sa configuration. Les bases de test permettent de valider beaucoup de choses en amont, mais une configuration particulière peut toujours réserver une surprise."
did: "Deux branches sont maintenues en parallèle, l'une en 7.2, l'autre en 8.5. De nouveaux serveurs ne disposent que de PHP 8.5, et les clients y basculent progressivement, après validation sur des bases de test."
result: Des clients tournent déjà en PHP 8.5 en production, et la bascule se poursuit.
stack: [PHP 7.2, PHP 8.5, Git (deux branches maintenues), Nouveaux serveurs PHP 8.5]
---
