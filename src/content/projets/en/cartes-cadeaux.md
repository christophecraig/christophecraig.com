---
lang: en
path: gift-cards
order: 3
color: block-lemon
visual: gift
visualAlt: "Diagram of a gift card added to an online basket"
org: Welogin
meta: Welogin · Full stack · In production
title: Gift cards, from the counter to the online shop
hook: A branch that had been open for almost a year, picked up, adapted for online sales and shipped to production.
tags: [Laravel, PHP, Full stack]
seoTitle: Gift cards and order service
seoDescription: Taking over a branch open for almost a year, adapting it for online sales and shipping it to production.
context: "A gift card feature lived in a branch that had been open for almost a year. It had been designed for over-the-counter sales only. Meanwhile, the rest of the codebase had moved on considerably."
problem: "The branch had to be brought up to date with the current code, then adapted for online sales, which weren't part of the original plan. Around it, several jobs still ran as cron scripts whose version control still needed sorting out."
did: |
  The database migrations hadn't been applied in production yet, so I took the opportunity to rework the structure. I moved the logic into WePanier, the Laravel service that validates orders, rather than leaving it in the legacy PHP 7 application.

  I also moved the cron scripts to a separate service. I carried the whole thing end to end, front and back.
result: "Gift cards are live: cards have been sold and redeemed. Processing is much faster, with less load and fewer calls, and expiry is now handled for other product types sitting in baskets too."
stack: [Laravel (WePanier), PHP, Cron script migration, Front and back end]
---
