# GolApp Studio — Website

Vitrine du studio indépendant : applications mobiles, outils numériques et ressources en préparation.

## Aperçu

Site public actuel : https://shamsgolap.github.io/golapp-studio-website/

Pour prévisualiser une branche sans la publier :

```sh
python3 -m http.server 8000
```

Ouvrir http://localhost:8000/ dans un navigateur. Aucun build, framework, CDN, police distante, outil de suivi ou service payant n'est nécessaire.

## Structure

- `index.html` : vitrine et navigation.
- `styles.css` : design responsive, styles partagés.
- `script.js` : navigation mobile améliorée progressivement et année du pied de page.
- `confidentialite.html` : notice de confidentialité du site.
- `favicon.svg` : identité visuelle.

## Vérification avant publication

- Tester à 320, 360, 390, 720, 768, 1024 et 1440 px, portrait et paysage ; pas de défilement horizontal, contenu et actions accessibles.
- Tester le menu au clavier, Escape, clic extérieur, changement de largeur et navigation vers chaque section ; sans JavaScript, tous les liens restent accessibles.
- Vérifier les liens externes et la notice de confidentialité, le zoom 200 %, le contraste et la réduction des animations.
- Vérifier les états des produits avant toute annonce : aucune date ni disponibilité publique non confirmée.
- Compléter les informations légales de l’éditeur avec les données officielles après immatriculation, avant le lancement commercial.

GitHub Pages déploie le site public ; vérifier la configuration de la source avant de fusionner une refonte.

© GolApp Studio. All rights reserved.
