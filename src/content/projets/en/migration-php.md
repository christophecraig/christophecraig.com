---
lang: en
path: php-migration
order: 2
color: block-forest
visual: branches
visualAlt: "Diagram of two branches maintained side by side, 7.2 and 8.5, with customers moving from one to the other"
org: Welogin
meta: Welogin · Back end and servers · Migration in progress
title: Moving a SaaS product from PHP 7.2 to PHP 8.5
hook: A customer-by-customer migration, with no big-bang switchover, on software used by more than 350 customers.
tags: [PHP, Migration, Servers]
seoTitle: PHP 7.2 to PHP 8.5 migration
seoDescription: Moving a SaaS product used by more than 350 customers to PHP 8.5, customer by customer, with two parallel branches.
context: Welogin has historically run on PHP 7.2. I'm leading its migration to PHP 8.5.
problem: "More than 350 customers use the software, each with their own data and configuration. Test databases catch a lot up front, but an unusual configuration can always throw up a surprise."
did: "Two branches are maintained side by side, one on 7.2 and one on 8.5. New servers run PHP 8.5 only, and customers move over to them gradually, after validation on test databases."
result: Some customers are already running on PHP 8.5 in production, and the migration continues.
stack: [PHP 7.2, PHP 8.5, Git (two maintained branches), New PHP 8.5 servers]
---
