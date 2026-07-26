# GéoClic Alerte V3.1

Version optimisée web/performance.

## Nouveautés
- Images en AVIF + WebP responsive.
- Balises `<picture>`, `srcset` et `sizes`.
- Première image de chaque page priorisée ; autres images en lazy loading.
- Anciennes images SVG/PNG de travail supprimées du zip.
- Page tarifs ajustée : lecture annuelle, positionnement des offres, prudence commande publique.
- Mention ajoutée : SMS et appels vocaux inclus dans le cadre d’un usage normal.
- CSS optimisé mobile + `content-visibility`.
- Fichier `.htaccess` optionnel pour cache et compression Apache.

## Poids
- Dossier illustrations : 1565.0 Ko.
- Les images sont réparties en plusieurs tailles pour charger moins lourd sur mobile.

## Test local
`python -m http.server 8000`

## Avant production
- Vérifier l’endpoint du formulaire `/api/public/contact`.
- Valider les mentions légales/hébergement définitifs.
- Faire relire le cadre RGPD par le DPO.


## V4 — Stratégie de pénétration du marché
- Ajout d’un Pack Lancement 6 mois à 2 990 € HT.
- Jusqu’à 150 sites protégés pour tester sur un vrai périmètre communal.
- Montant déductible de la première année d’abonnement en cas de souscription annuelle avant la fin du pack.
- Ajout d’un Pack Commune Référence à 1 990 € HT sous conditions, destiné aux premières communes vitrine.
- Mise à jour de la page Tarifs, de l’accueil, de la FAQ et de la page Pour qui.
