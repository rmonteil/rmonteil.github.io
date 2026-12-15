---
title: 'La Sardine Borgne, un point and click de pirates dans le navigateur'
description: "Un petit jeu d'aventure point and click dans l'esprit des jeux de pirates déjantés des années 90, avec son histoire, ses personnages et son pixel art, jouable dans le navigateur."
pubDate: '2026-12-12'
heroImage: '/blog/sardine-borgne.jpg'
---

J'ai grandi avec les point and click des années 90, ceux où on combine un poulet en caoutchouc avec une poulie et où on gagne les combats à l'épée à coups d'insultes. J'ai toujours eu envie d'en faire un, alors je me suis lancé : **La Sardine Borgne** est un petit jeu d'aventure qui tourne dans le navigateur, avec une histoire, des personnages et des graphismes originaux.

## L'histoire

Gaspard Lacrevette veut devenir pirate. Problème : l'archipel appartient désormais à une compagnie très sérieuse, dirigée par la baronne Tampon-Duroc, qui a rendu la piraterie… administrative. Il faut une licence, un formulaire en trois exemplaires et un coup de tampon pour monter à bord d'un navire. Les vrais pirates ont disparu, et le plus grand d'entre eux, le capitaine Barbe-Grise, croupit dans une forteresse de paperasse.

Gaspard va donc devoir sortir un rafiot pourri de la fourrière, recruter l'équipage le plus incompétent des sept mers, apprendre l'escrime en rimes auprès d'un perroquet, battre en duel un bretteur très imbu de lui-même et faire sortir Barbe-Grise de prison. Le ton est absurde et bon enfant : le jeu se moque de la bureaucratie et des faux pirates, pas des gens.

## Ce qu'il propose

- **Six chapitres**, de la taverne de nuit au trésor final, avec une vingtaine de lieux et toute une galerie de personnages à qui parler.
- **Les commandes classiques** : on clique sur un verbe (« Prendre », « Utiliser », « Parler à »…), puis sur un objet, on combine les objets de l'inventaire, et le clic droit lance l'action par défaut.
- **Des dialogues à choix**, et des énigmes où il faut réfléchir un peu de travers.
- **Des duels à l'épée en rimes** : l'adversaire attaque avec une réplique qui annonce où va la lame et finit sur une rime. On choisit une garde (haute, médiane, basse), puis une riposte qui rime. Un assaut perdu, et on apprend la riposte qui nous manquait, pour la prochaine fois.
- **De la musique et des bruitages**, un générique de fin, et une sauvegarde automatique dans le navigateur à chaque chapitre.
- **Sur téléphone et tablette aussi** : commandes tactiles (un appui long pour l'action par défaut), plein écran, et on peut l'ajouter à l'écran d'accueil pour jouer sans les barres du navigateur.

Une bonne partie de l'humour passe par les dialogues.

## Sous le capot

- **TypeScript** et **Vite**, sans aucune dépendance à l'exécution. Le jeu est dessiné sur un **Canvas** en 320×200, comme à l'époque, puis agrandi avec des pixels bien nets.
- Aucun fichier image pour les décors : les lieux sont **générés par le code**, avec un petit moteur d'éclairage (une hauteur pour chaque pixel, des lumières colorées, des ombres et du tramage) qui donne ce rendu de pixel art peint à la main.
- La musique et les bruitages sont **synthétisés avec Web Audio**, sans fichier audio non plus.
- Hébergé sur **GitHub Pages**, déployé à chaque push.

## L'essayer

Le jeu se joue sur [sardine-borgne.robinmonteil.fr](https://sardine-borgne.robinmonteil.fr), et le code est sur [GitHub](https://github.com/rmonteil/sardine-borgne). C'est un prototype et un projet perso, il reste sûrement quelques angles à arrondir, mais on peut le finir du début à la fin.
