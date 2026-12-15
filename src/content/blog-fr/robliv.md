---
title: 'Robliv, pour savoir quels livres sont sur mes étagères'
description: "Une appli de bibliothèque perso pour les livres et les BD : on scanne les codes-barres à la suite, les séries sont reconnues toutes seules, et tout se synchronise par mon propre Google Drive."
pubDate: '2026-12-15'
heroImage: '/blog/robliv.jpg'
---

À la maison, il y a des livres et des BD partout : dans le salon, dans les chambres des enfants, dans des cartons au grenier. Je ne me souviens jamais si on a déjà le tome 12 d'une série, à qui j'ai prêté tel roman, ou sur quelle étagère un livre a fini. Je gardais tout ça dans une appli de catalogue existante, mais je voulais quelque chose de plus rapide à remplir, qui marche hors connexion et qui garde mes données chez moi. Alors j'ai fait **Robliv**.

## Ce qu'elle fait

- **Le scan en rafale** : on passe la caméra sur les codes-barres les uns après les autres, et chaque livre est ajouté sans toucher l'écran. Les doublons sont signalés tout de suite, pour savoir si on l'a déjà.
- **Des fiches qui se remplissent toutes seules** : titre, auteur, éditeur, résumé, nombre de pages et couverture, depuis la Bibliothèque nationale de France, Google Books et Open Library. Si aucune couverture n'est trouvée, on peut prendre le livre en photo.
- **Les séries automatiques** : les tomes d'une même série sont regroupés et triés, ce qui est bien pratique pour les BD. Une alerte, en option, peut même prévenir quand un nouveau tome d'une série qu'on possède sort.
- **À qui et où** : chaque livre a un propriétaire (moi, les enfants, la famille) et un emplacement (salon, chambre, grenier…), proposés pendant la saisie et utilisables comme filtres.
- **Les prêts** : on prête un livre à quelqu'un, on voit ceux qui sont dehors et ceux qui sont en retard, et on reçoit un rappel sur Android le jour où il doit revenir.
- **Tri, filtres et recherche** dans toute la bibliothèque, et des **actions groupées** : un appui long pour sélectionner plusieurs livres et changer d'un coup leur statut, leur propriétaire, leur série ou leur emplacement.
- **Des statistiques** : combien de livres, combien de lus, les pages, les prêts, les livres ajoutés chaque mois, les auteurs, séries et emplacements les plus présents.
- **Import et export** : import depuis Libib, export en CSV (pour un tableur ou pour Libib) ou en sauvegarde JSON complète.

L'interface suit Material 3, pour qu'on se sente dans une vraie appli Android sur le téléphone. Sur grand écran, la liste et la fiche du livre s'affichent côte à côte.

## Mes données restent chez moi

Robliv n'a pas de serveur. La bibliothèque est enregistrée sur l'appareil, et tout fonctionne hors connexion. Pour l'utiliser sur plusieurs appareils, on peut activer la synchronisation avec Google Drive : l'appli ne demande alors accès qu'à son propre dossier caché dans votre Drive, où elle range un seul fichier, et ne voit aucun de vos autres fichiers. La seule chose envoyée aux services de livres, c'est l'ISBN.

## Sous le capot

- **Svelte 5**, **TypeScript** et **Vite**, en PWA installable depuis le navigateur.
- **Dexie** (IndexedDB) pour le stockage local et **MiniSearch** pour la recherche.
- **Capacitor** pour emballer la même appli pour Android, avec **ML Kit** pour lire les codes-barres. Dans le navigateur, le scan passe par l'API BarcodeDetector, avec une solution de repli en WebAssembly.
- La logique métier (ISBN, séries, fusion des fiches, statistiques, exports) est séparée de l'interface et couverte par des tests **Vitest**.
- Hébergé sur **GitHub Pages**. Chaque push sur la branche principale construit aussi un APK Android signé, et l'appli sait télécharger et installer ses propres mises à jour.

## L'essayer

L'appli web est sur [robliv.robinmonteil.fr](https://robliv.robinmonteil.fr), et le code sur [GitHub](https://github.com/rmonteil/robliv). L'APK Android est dans les [Releases](https://github.com/rmonteil/robliv/releases/tag/android-latest). C'est un projet perso, fait d'abord pour mes propres étagères, mais il a déjà remplacé mon ancienne appli de catalogue.
