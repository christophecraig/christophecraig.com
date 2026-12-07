# Visuels (étape 4)

Captures réelles des projets, mises en scène sur le pastel du projet (charte v2, § Images ; SPEC § 11).

## Ce qui existe

| Projet | Pastel | Scène composée | Captures brutes |
| --- | --- | --- | --- |
| Chez Dub! (chezdub.fr) | `block-pink` | `src/assets/projets/chez-dub-scene.jpg` | `src/assets/captures/chez-dub-{ordinateur,mobile}.jpg` |
| Apprentis Agris | `block-lilac` | `src/assets/projets/apprentis-agris-scene.jpg` | `src/assets/captures/apprentis-agris-{ordinateur,mobile}.jpg` |
| Carnet de bord NZ | `block-lilac` | `src/assets/projets/carnet-nz-scene.jpg` | `src/assets/captures/carnet-nz-{ordinateur,mobile}.jpg` |

- Captures prises le 7 décembre 2026 sur les sites publics : ordinateur 1440 px de large en @2x, mobile 390 px en @3x (Playwright). Bandeau de cookies masqué sur Apprentis Agris.
- Scènes : 2400 × 1500 px (1200 × 750 @2x), JPEG qualité 90. Cadre de navigateur (barre crème, adresse du site) et téléphone en bas à droite. Elles passent par `astro:assets` à l'intégration (formats et tailles générés au build).
- Gabarit : [`scene.html`](scene.html) (paramètres `d`, `m`, `c` = token pastel, `url`). Script : [`compose.cjs`](compose.cjs) (`RAW=<dossier des PNG bruts> node docs/refonte/visuels/compose.cjs`).

## Ce qui reste en schéma (choix assumé)

| Projet | Visuel | Pourquoi |
| --- | --- | --- |
| Plan de salle (Welogin) | Schéma SVG de la maquette | En attente de la page publique d'un client (non bloquant) |
| Migration PHP | Schéma SVG (deux branches) | Code interne, rien de public à montrer |
| Cartes cadeaux | Schéma SVG | Parcours dans une application privée |

## Emplacements prévus, à fournir plus tard (non bloquant)

- **Vidéo en boucle du plan de salle** : dès que la page client est disponible.
- **Vidéo ou photo des écrans de Chez Dub!** : à filmer sur place (`chez-dub-ecran.jpg` en attendant).
- **Captures de Kindred** (Labo) : application privée, à fournir par Christophe. D'ici là, carte du Labo sans image.
- **Magasin des parents** (Labo) : pas de visuel, carte texte.
- **Photos de Christophe** : `src/assets/photos/` (`portrait.jpg`, `chez-dub-ecran.jpg`, `portique.jpg`, `course-*.jpg`). Tant qu'un fichier manque, l'emplacement s'affiche en `surface-sunk` avec un rayon `radius-lg`, sans casser la page (portrait et courses). `chez-dub-ecran.jpg` et `portique.jpg` n'apparaissent qu'une fois déposées.
