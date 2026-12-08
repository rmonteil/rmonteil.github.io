---
title: 'Cinematch, pour enfin choisir un film à plusieurs'
description: "Chacun swipe des films et des séries de son côté, et l'appli montre ce que tout le groupe a envie de regarder."
pubDate: '2026-12-08'
heroImage: '/blog/cinematch.jpg'
---

On connaît tous la scène : on s'installe devant la télé, on fait défiler le catalogue pendant vingt minutes, personne n'est d'accord, et on finit par revoir un film qu'on connaît par cœur. **Cinematch** essaie de régler ça avec une idée simple : chacun vote de son côté, sur son téléphone, et l'appli trouve ce qui plaît à tout le monde.

## Ce qu'elle fait

- **On swipe** : à droite « J'aime », en haut « Pourquoi pas », à gauche « Non merci », en bas « Déjà vu ». Et on peut annuler un vote.
- **Des groupes** : couple, coloc, potes, famille. On invite les autres par un lien ou un code, sans qu'ils aient besoin de créer un compte : un prénom suffit.
- **Les matchs** : « Tout le monde aime », « Tout le monde est partant », les meilleurs compromis, et un tirage au sort partagé quand on hésite encore.
- **La soirée ciné** : un membre lance un compte à rebours de 5, 10 ou 15 minutes pour tout le groupe. À la fin, chacun voit le podium des trois meilleurs matchs et on choisit le film du soir.
- **Des alertes** : quand tout le groupe aime le même titre, chacun est prévenu, même appli fermée.
- **Vus ensemble** : après la séance, on range le film dans la liste du groupe et chacun le note. Les genres bien notés remontent ensuite dans les suggestions.
- **Des filtres communs** : film ou série, durée, note minimale, année, âge des plus jeunes, genres, plateformes (Netflix, Prime Video, Disney+…) ou ambiance (rire, frissonner, pleurer un bon coup, cocooning…).
- **Un catalogue sans fin**, avec affiches, résumés en français, classification par âge et plateformes disponibles en France, plus les notes IMDb, Rotten Tomatoes et Metacritic.
- **Le mode « un seul téléphone »**, quand on se passe l'appareil sur le canapé, avec des profils enfants.

L'interface est pensée pour le téléphone d'abord, et s'ajoute à l'écran d'accueil comme une vraie appli.

## Sous le capot

- Un site statique en **JavaScript**, sans framework ni étape de build.
- **Supabase** pour la base de données (avec des règles d'accès qui réservent chaque groupe à ses membres), la connexion anonyme, le temps réel et les fonctions serveur.
- **TMDB** pour le catalogue et les plateformes, **OMDb** pour les notes.
- Le **Web Push** pour les alertes de match.
- Hébergé sur **Netlify**, avec un déploiement automatique par GitHub Actions qui met d'abord la base à jour, puis publie le site.

Tout tient dans les offres gratuites, ce qui suffit largement pour un groupe d'amis.

## L'essayer

L'appli est en ligne sur [cinematch.robinmonteil.fr](https://cinematch.robinmonteil.fr). Créez un groupe, envoyez le lien à ceux avec qui vous regardez la télé, et laissez les matchs décider.
