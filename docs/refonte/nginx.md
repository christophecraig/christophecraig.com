# Réglages nginx à faire après la mise en ligne

> Noté à la recette (7 déc. 2026). Christophe n'avait pas accès au serveur ce jour-là. Le site fonctionne sans ces réglages ; ils améliorent le référencement et les erreurs.
> Je n'ai pas vu la configuration actuelle du serveur : à adapter au bloc `server` existant de christophecraig.com.

## 1. Page 404

Le build produit `404.html` (texte FR et EN, `noindex`). Sans réglage, nginx affiche sa propre page d'erreur.

```nginx
error_page 404 /404.html;
location = /404.html { internal; }
```

## 2. Vraies redirections 301

Aujourd'hui, les anciennes adresses sont des pages HTML de redirection générées par Astro (`<meta http-equiv="refresh">`, statut 200). Elles marchent, mais les moteurs de recherche préfèrent une 301. Liste tirée de `astro.config.mjs` (`redirects`) :

```nginx
location = / { return 301 /fr/; }

location ~ ^/fr/realisations/?$                      { return 301 /fr/projets/; }
location ~ ^/fr/realisations/chez-dub/?$             { return 301 /fr/projets/chez-dub/; }
location ~ ^/fr/realisations/les-apprentis-agris/?$  { return 301 /fr/#t-labo; }
location ~ ^/fr/realisations/les-garcons-bouchers/?$ { return 301 /fr/projets/; }
location ~ ^/fr/realisations/coinchette/?$           { return 301 /fr/projets/; }
location ~ ^/fr/articles/?$                          { return 301 /fr/notes/; }
location ~ ^/fr/recherche/?$                         { return 301 /fr/; }

location ~ ^/en/realisations/?$                      { return 301 /en/projects/; }
location ~ ^/en/realisations/chez-dub/?$             { return 301 /en/projects/chez-dub/; }
location ~ ^/en/realisations/les-apprentis-agris/?$  { return 301 /en/#t-labo; }
location ~ ^/en/realisations/les-garcons-bouchers/?$ { return 301 /en/projects/; }
location ~ ^/en/realisations/coinchette/?$           { return 301 /en/projects/; }
location ~ ^/en/articles/?$                          { return 301 /en/notes/; }
location ~ ^/en/search/?$                            { return 301 /en/; }
```

Si une adresse est ajoutée à `redirects` dans `astro.config.mjs`, l'ajouter ici aussi.

## 3. Cache longue durée des fichiers du site

Les fichiers de `/_astro/` (CSS, JavaScript, polices, images) ont un nom qui change à chaque modification : on peut les garder en cache un an. Les polices ne sont alors téléchargées qu'à la première visite, ce qui compte depuis l'étranger (serveur en France).

```nginx
location /_astro/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
}
```

Si la compression n'est pas déjà active : `gzip on; gzip_types text/css application/javascript image/svg+xml;` (les polices WOFF2 sont déjà compressées).

## 4. Vérifier ensuite

```sh
sudo nginx -t && sudo systemctl reload nginx
curl -sI https://christophecraig.com/fr/realisations/ | head -3   # attendu : 301, Location: /fr/projets/
curl -sI https://christophecraig.com/nimporte-quoi | head -1      # attendu : 404
curl -sI https://christophecraig.com/fr/ | grep -o '/_astro/[^"]*css' # puis curl -sI sur ce fichier : Cache-Control immutable
```
