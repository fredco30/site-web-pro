# GéoClic Suite — site geoclic.fr

Site statique de GéoClic Suite, déployé sur https://geoclic.fr.

Couvre les deux activités :
- **GéoClic Suite Collectivités** : logiciels SaaS pour mairies (signalements citoyens, SIG, terrain mobile, IA)
- **GéoClic Suite Pro** : sites internet pour artisans/commerçants et applications métier sur mesure (voir `creations-web.html`)

## Structure

```
.
├── index.html                 ← accueil collectivités
├── creations-web.html         ← page offre pro (sites + apps)
├── fonctionnalites.html
├── tarifs.html / tarifs-ia.html
├── comparatif.html
├── video.html / demo-ia.html
├── contact.html
├── mentions-legales.html
├── logiciel-gestion-commune.html
├── logiciel-gestion-requetes-citoyennes.html
├── style.css
├── animations.js
├── sitemap.xml / robots.txt
├── assets/                    ← logo
├── screenshots/               ← captures produit + cas client HIPOLEM
└── videos/                    ← pitch commercial
```

## Déploiement

Le site est servi en statique depuis un VPS Ubuntu OVH.

**Déploiement initial sur serveur** :
```bash
ssh ubuntu@<IP-SERVEUR>
cd /opt/geoclic_final/geoclic_suite/deploy
sudo mv www www.bak.$(date +%Y%m%d)
sudo git clone https://github.com/fredco30/site-web-pro.git www
sudo chown -R www-data:www-data www
sudo systemctl reload nginx   # ou apache2
```

**Mise à jour ensuite** :
```bash
cd /opt/geoclic_final/geoclic_suite/deploy/www
sudo git pull
sudo systemctl reload nginx   # uniquement si config nginx change
```

## Édition locale

```bash
cd C:/Users/projets/site-web-pro
# ... éditer les fichiers ...
git add .
git commit -m "Description de la modification"
git push
```

Puis sur le serveur : `git pull`.
