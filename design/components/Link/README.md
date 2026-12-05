# Link

Lien textuel souligné, en `accent` par défaut ou en variante discrète `cc-link--quiet`.

## Ce que le consommateur fournit
- Un texte de lien qui décrit sa destination (« GitHub », « le projet Coinchette »), jamais « cliquez ici ».
- `target="_blank"` seulement pour un lien externe, toujours accompagné de `rel="noopener"`.

## Règles
- Dans le texte courant, un lien est **toujours souligné** (1px, décalé de 3px, 2px au survol). La couleur seule ne suffit pas.
- `cc-link--quiet` (texte `ink`, soulignement `line-strong`) sert pour les liens secondaires : Footer, mentions, métadonnées.
- Dans le composant Prose, les liens prennent ce style automatiquement.

## Interdits
- Pas de soulignement animé qui se dessine de gauche à droite (l'ancien `.link-underline` est retiré).
- Pas de lien en `ink-muted`.
