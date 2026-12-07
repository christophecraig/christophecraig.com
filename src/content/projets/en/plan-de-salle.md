---
lang: en
path: seating-plan
order: 1
color: block-sky
visual: seats
visualAlt: "Diagram of a seating plan: free, taken and selected seats"
org: Welogin
meta: Welogin · Front end · In production
title: Choosing your seat on a seating plan
hook: An interactive seating plan for the public that responds instantly, even when the server takes its time.
tags: [React, Next.js, Konva]
seoTitle: Seat booking on a seating plan
seoDescription: An interactive seating plan in React, Next.js and Konva, with an optimistic interface to mask the latency of a legacy back end.
context: "Welogin, built by Log'in Informatique, is ticketing and management software for tourism and culture: more than 350 customers, more than 950 points of sale and more than 240 online shops. Members of the public needed to choose a seat on a seating plan and book it straight from a customer's online shop."
problem: "The Laravel back end is slow to respond. The cause is a legacy database architecture: however clean the code, a booking takes time. On a seating plan that delay shows immediately, because every click waits for an answer."
did: |
  I designed and built the front end in React and Next.js, drawing the plan on a canvas with Konva. Instead of making visitors wait, I built an optimistic interface: the seat shows as booked the moment the request is sent.

  If someone else grabbed it in the meantime, the plan reloads and displays the error. As far as I know, it was a first at the company.
result: "The seating plan is live and used by the public on a customer's online shop. Clicks take effect instantly, and a seat that's already gone is still handled cleanly."
stack: [React, Next.js, Konva (canvas), existing Laravel API]
---
