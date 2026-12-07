# CaseCard

Carte d'étude de cas. Chaque projet a son bloc pastel attitré, repris sur sa page et dans le fond de ses captures :

| Projet | `--case` |
| --- | --- |
| Plan de salle | `var(--block-sky)` |
| Migration PHP | `var(--block-forest)` |
| Cartes cadeaux | `var(--block-lemon)` |
| Chez Dub! | `var(--block-pink)` |
| (Labo, Offre) | `var(--block-lilac)` |

- Zone média 16:10 : capture composée pour l'emplacement, jamais recadrée (`object-fit: cover` interdit).
- Survol : monte de 6px et penche de 0,6° avec `ease-spring`. Pressée : `scale(0.97)` puis rebond.
- Texte en `ink`, métadonnées en `ink-muted` (contrastes vérifiés sur les cinq blocs).
