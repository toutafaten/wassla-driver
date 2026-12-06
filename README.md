# Wassla Driver – site de téléchargement (Livreurs)

Site indépendant (Node.js + Express + EJS), en FR / AR / EN. La page est à la racine : `/`, `/ar`, `/en`.

## Lancer
```
npm install
npm start        # http://localhost:3002
```

## Production
```
PORT=3002 SITE_URL=https://driver.wassla-delivery.com npm start
# ou avec pm2 :
SITE_URL=https://driver.wassla-delivery.com PORT=3002 pm2 start server.js --name wassla-driver --update-env
```
Puis Nginx + HTTPS devant le port 3002.

Variables : `PORT` (défaut 3002), `SITE_URL` (défaut https://driver.wassla-delivery.com), `MAIN_SITE` (défaut https://wassla-delivery.com).

## Où modifier quoi
- Liens Play Store / App Store, textes, titres SEO : `config/apps.js`
- Animations et couleurs : `public/css/style.css` (variables en haut)
- Comportement (store détecté, partage, parallaxe) : `public/js/main.js`
- QR code : `/go` redirige vers le bon store selon l'appareil.
