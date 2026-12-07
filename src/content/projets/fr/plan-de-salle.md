---
lang: fr
path: plan-de-salle
order: 1
color: block-sky
visual: seats
visualAlt: "Schéma d'un plan de salle : des places libres, prises et sélectionnées"
org: Welogin
meta: Welogin · Front-end · En production
title: Choisir sa place sur un plan de salle
hook: Un plan de salle interactif pour le grand public, qui répond au clic même quand le serveur prend son temps.
tags: [React, Next.js, Konva]
seoTitle: Réservation sur plan de salle
seoDescription: Un plan de salle interactif en React, Next.js et Konva, avec une interface optimiste pour masquer la latence d'un back-end historique.
context: "Welogin, édité par Log'in Informatique, est un logiciel de billetterie et de gestion pour le tourisme et la culture : plus de 350 clients, plus de 950 points de vente équipés, plus de 240 sites de vente en ligne. Le grand public devait pouvoir choisir sa place sur un plan de salle et la réserver directement dans la boutique en ligne d'un client."
problem: "Le back-end Laravel répond lentement. La cause est une architecture de base de données historique : même avec un code propre, une réservation prend du temps. Sur un plan de salle, ce délai se remarque tout de suite, parce que chaque clic attend une réponse."
did: |
  J'ai conçu et développé le front en React et Next.js, avec un plan dessiné en canvas grâce à Konva. Plutôt que de faire attendre le visiteur, j'ai mis en place une interface optimiste : la place passe en « réservée » dès l'envoi de la requête.

  Si elle a été prise entre-temps par quelqu'un d'autre, l'interface recharge le plan et affiche l'erreur. À ma connaissance, c'était une première dans l'entreprise.
result: "Le plan de salle est en production, utilisé par le grand public sur la boutique en ligne d'un client. Le clic a un effet immédiat, et le cas de la place déjà prise reste traité proprement."
stack: [React, Next.js, Konva (canvas), API Laravel existante]
---
