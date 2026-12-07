---
lang: fr
path: plan-de-salle
order: 1
color: block-sky
visual: seats
visualAlt: "Schéma d'un plan de salle : des places libres, prises et sélectionnées"
org: Welogin
meta: Welogin · Front-end · En production
title: "Refondre le plan de salle de la boutique en ligne"
hook: "Dans le cadre de la nouvelle boutique en ligne Welogin (V3), la refonte du plan de salle de la vente en ligne."
tags: [React, Next.js, Konva]
seoTitle: "Refonte du plan de salle de la boutique en ligne"
seoDescription: "Refonte du plan de salle de la vente en ligne pour la nouvelle boutique Welogin (V3), en React, Next.js et Konva."
context: "Welogin, édité par Log'in Informatique, est un logiciel de billetterie et de gestion pour le tourisme et la culture : plus de 350 clients, plus de 950 points de vente équipés, plus de 240 sites de vente en ligne. Welogin a développé une nouvelle version de sa boutique en ligne, la V3."
problem: "Dans le cadre de cette nouvelle boutique, le plan de salle de la vente en ligne était à refaire : c'est là que le grand public choisit sa place et la réserve directement dans la boutique en ligne d'un client."
did: |
  J'ai fait la refonte du plan de salle pour la vente en ligne. J'ai conçu et développé le front en React et Next.js, avec un plan dessiné en canvas grâce à Konva.

  J'ai choisi une interface optimiste, pour un retour instantané : la place passe en « réservée » dès le clic, sans aucun délai. Dans la plupart des cas, c'est exactement ce qui se passe, et le visiteur n'attend jamais. Si, plus rarement, quelqu'un d'autre a pris la place entre-temps, le plan se met à jour et le visiteur est prévenu. À ma connaissance, c'était une première dans l'entreprise.
result: "Le nouveau plan de salle est en production dans la boutique V3, utilisé par le grand public sur la boutique en ligne d'un client. Chaque clic a un retour instantané, et le cas plus rare de la place déjà prise est traité proprement."
stack: [React, Next.js, Konva (canvas), API Laravel existante]
---
