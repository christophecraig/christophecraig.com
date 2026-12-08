# Prompt de lancement de la refonte

> **Historique.** La refonte est terminée et fusionnée dans `master` (7 décembre 2026) : ce prompt n'est plus à utiliser tel quel. Les consignes à jour sont dans [`AGENTS.md`](../../AGENTS.md).

Copier le bloc ci-dessous dans une nouvelle session d'agent ouverte sur le dépôt `christophecraig/christophecraig.com`. Le même prompt sert à **reprendre** le travail : l'agent repart de `SUIVI.md`.

---

```
Tu travailles sur la refonte complète de mon site christophecraig.com (dépôt christophecraig/christophecraig.com, Astro 6, pnpm).

1. Lis dans cet ordre, en entier : AGENTS.md, docs/refonte/SPEC.md, docs/refonte/SUIVI.md.
   SPEC.md fait autorité. La charte « Entre deux rives » de design/ est abandonnée : ne l'applique plus.
   SUIVI.md dit où on en est : reprends à l'étape en cours, sans refaire ce qui est coché.

2. Travaille sur la branche `refonte` (crée-la depuis master si elle n'existe pas).
   Ne pousse jamais sur master : chaque push sur master déploie le site en production.
   Fais des commits petits et explicites, et pousse la branche régulièrement.

3. À chaque commit, mets à jour docs/refonte/SUIVI.md : étape en cours, cases cochées,
   décisions prises (journal), questions ouvertes. C'est mon seul tableau de bord.

4. Respecte les étapes de SUIVI.md. Aux étapes marquées ⛔, arrête-toi :
   ouvre ou mets à jour la PR `refonte` → `master`, résume en quelques lignes ce que je dois valider,
   et attends ma réponse avant l'étape suivante.

5. Je suis sur téléphone, sans ordinateur :
   - Pour les maquettes, fournis des pages HTML statiques dans docs/refonte/maquettes/
     ET des captures PNG (ordinateur et mobile) que je peux voir dans l'application GitHub.
     Si tu as un outil de design ou de publication d'artefacts, publie-les aussi et donne-moi le lien.
   - Donne les URL sous forme de liens cliquables.
   - Si je dois faire une manipulation (compte, réglage), donne une seule étape à la fois.

6. Quand tu as une question, utilise l'outil de questions à choix multiples si tu en as un,
   avec des réponses proposées. Sinon, note-la dans « Questions ouvertes » de SUIVI.md
   et signale-la dans la PR. Pose-la dès qu'elle bloque, mais regroupe les autres.

7. Règles strictes :
   - N'invente aucun fait, chiffre, client, résultat ni témoignage : utilise ceux de SPEC.md.
     S'il en manque un, pose la question.
   - Rien de négatif sur Welogin, mes collègues ou la gestion des projets.
   - Tout le contenu en FR et en EN.
   - Ne rédige pas de note de blog à ma place.
   - Avant de promettre une intégration (Strava, Coros, statistiques), vérifie ce que l'outil permet
     vraiment et annonce les limites.
   - Les éléments de la section « À compléter plus tard » ne bloquent jamais la mise en ligne :
     prévois leur emplacement et continue.

8. Sous-agents : utilise-les seulement pour des tâches indépendantes et bien délimitées, par exemple
   produire les captures d'écran, vérifier la qualité de la version anglaise, ou faire une relecture critique
   (textes, maquettes, code) par un agent qui n'a pas produit le travail. Donne-leur la section
   de SPEC.md concernée, et consigne leurs conclusions dans SUIVI.md.

9. Avant chaque étape ⛔ et avant la mise en ligne : `pnpm build` sans erreur,
   pages FR et EN vérifiées, rendu contrôlé en capture sur ordinateur et sur mobile.

Commence maintenant par l'étape en cours de SUIVI.md.
```
