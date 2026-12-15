---
title: 'Home Assistant Companion, ma maison dans la barre de GNOME'
description: "Une extension GNOME Shell qui affiche les capteurs de Home Assistant dans la barre du haut et permet de piloter la maison sans quitter son bureau."
pubDate: '2026-12-08'
heroImage: '/blog/gnome-ha-companion.jpg'
---

J'utilise [Home Assistant](https://www.home-assistant.io/) pour la domotique de la maison, et je passe une bonne partie de mes journées sur Ubuntu. Sur le téléphone, l'appli officielle fait très bien le lien entre les deux. Sur l'ordinateur, il fallait ouvrir un onglet du navigateur pour éteindre une lumière ou vérifier la température. D'où cette extension pour GNOME Shell (versions 45 à 50).

## Ce qu'elle fait

- **Dans la barre du haut** : les entités de mon choix (température, porte d'entrée, détecteur de mouvement…), avec leur icône et leur valeur, mises à jour en temps réel.
- **Un menu** pour piloter la maison : allumer et éteindre, régler la luminosité ou le volume avec un curseur, ouvrir les volets, changer la consigne du thermostat, lancer une scène. Les entités peuvent être rangées par pièce, avec un petit graphique des dernières 24 heures à côté des capteurs.
- **Les caméras** : la vidéo en direct dans le menu, ou une image rafraîchie toutes les deux secondes.
- **Des règles** du type « quand le mouvement est détecté et qu'il fait nuit, alors fais clignoter l'icône en rouge et ouvre la carte de la caméra ». Une entité peut aussi n'apparaître que quand une règle le demande, par exemple le détecteur de l'entrée seulement quand il y a quelqu'un.
- **Une carte** qui s'ouvre sous l'entité, avec la caméra, un graphique ou d'autres entités et leurs commandes.
- **Assist** : on tape une phrase (« éteins la cuisine ») directement dans le menu.
- **Des raccourcis clavier** pour n'importe quelle action, utilisables partout dans GNOME.
- **L'ordinateur comme appareil de Home Assistant**, comme le téléphone : il reçoit les notifications avec leurs boutons, et remonte quelques capteurs (écran verrouillé, utilisateur actif, mise en veille, batterie). De quoi écrire une automatisation « je quitte mon bureau, on éteint le bureau ».
- **Bascule automatique** entre l'adresse interne et l'adresse externe de Home Assistant selon le Wi-Fi, comme l'appli Android.

Les préférences ressemblent aux Paramètres de GNOME, avec une recherche, des suggestions pendant la saisie et un export des réglages. Le jeton d'accès est rangé dans le trousseau GNOME, et l'extension est traduite en français.

## Sous le capot

C'est une extension GNOME Shell classique, en **JavaScript** (GJS), avec **libadwaita** pour les préférences. Elle se connecte à l'API WebSocket de Home Assistant et ne s'abonne qu'aux entités utilisées, sans interroger le serveur en boucle. Elle utilise **NetworkManager** pour savoir si on est à la maison et **libsecret** pour le jeton. Les icônes Material Design de Home Assistant sont incluses.

## L'essayer

Le code est sur [GitHub](https://github.com/rmonteil/gnome-ha-companion), sous licence GPL. Le README explique comment l'installer (un `make install` suffit) et la configurer. C'est un projet perso, fait pour ma maison, mais il devrait marcher avec n'importe quelle installation de Home Assistant.
