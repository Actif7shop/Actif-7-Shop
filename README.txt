# Actif7zz Shop — starter Mini App Telegram

## Contenu
- `index.html` : prototype frontend responsive avec SDK Telegram Web App.
- Le catalogue, le panier et les vues sont une démonstration locale.
- Aucun paiement réel, aucune commande persistante et aucun panneau admin sécurisé ne sont activés.

## Publication rapide sur Vercel
1. Décompressez `actif7zz-miniapp.zip`.
2. Ouvrez https://vercel.com/new
3. Choisissez l'option d'import/déploiement manuel si elle est proposée, puis glissez-déposez le dossier contenant `index.html`.
4. Déployez le projet et copiez l'URL HTTPS fournie par Vercel.
5. Testez l'URL dans un navigateur avant de la configurer dans BotFather.

Si le tableau de bord demande un framework, choisissez un déploiement statique / Other. Aucun build command n'est nécessaire et le dossier de sortie est `.`.

## Connexion Telegram
Dans @BotFather, utilisez `/setmenubutton`, sélectionnez le bot Actif7zz, choisissez le titre `Ouvrir la boutique`, puis collez l'URL HTTPS Vercel.

Vous pouvez aussi configurer une Main Mini App depuis les réglages du bot dans BotFather.

## Avant une vraie mise en production
- Ajouter un backend HTTPS et une base de données pour les utilisateurs, produits, paniers et commandes.
- Vérifier côté serveur le champ `Telegram.WebApp.initData` avec le token du bot.
- Ne jamais mettre le token du bot dans `index.html` ou dans le navigateur.
- Construire une authentification admin côté serveur.
- Intégrer un fournisseur de paiement compatible avec le pays et le type de produits vendus. Pour les biens et services numériques vendus dans Telegram, vérifier les règles Telegram Stars.
- Ajouter validation des commandes, gestion des erreurs, politique de confidentialité et conditions de vente.
