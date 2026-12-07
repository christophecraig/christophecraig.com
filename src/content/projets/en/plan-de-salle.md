---
lang: en
path: seating-plan
order: 1
color: block-sky
visual: seats
visualAlt: "Diagram of a seating plan: free, taken and selected seats"
org: Welogin
meta: Welogin · Front end · In production
title: "Rebuilding the seating plan for the online shop"
hook: "Part of Welogin's new online shop (V3): a rebuild of the seating plan for online sales."
tags: [React, Next.js, Konva]
seoTitle: "Seating plan rebuild for the online shop"
seoDescription: "A rebuild of the online sales seating plan for Welogin's new online shop (V3), in React, Next.js and Konva."
context: "Welogin, built by Log'in Informatique, is ticketing and management software for tourism and culture: more than 350 customers, more than 950 points of sale and more than 240 online shops. Welogin built a new version of its online shop, V3."
problem: "As part of the new shop, the online sales seating plan needed rebuilding: it's where members of the public choose a seat and book it straight from a customer's online shop."
did: |
  I rebuilt the seating plan for online sales. I designed and built the front end in React and Next.js, drawing the plan on a canvas with Konva.

  I chose an optimistic interface for instant feedback: the seat shows as booked the moment you click, with no delay at all. In most cases that's exactly what happens, so the visitor never waits. In the rarer case where someone else took the seat in the meantime, the plan updates and the visitor is told. As far as I know, it was a first at the company.
result: "The new seating plan is live in the V3 shop, used by the public on a customer's online shop. Every click gets instant feedback, and the rarer case of a seat that's already gone is handled cleanly."
stack: [React, Next.js, Konva (canvas), existing Laravel API]
---
