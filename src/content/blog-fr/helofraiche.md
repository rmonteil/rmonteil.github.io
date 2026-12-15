---
title: 'hélofraiche, les repas de la semaine choisis en deux minutes'
description: "Une petite appli web qui planifie les repas de la semaine à partir de mes recettes et sort la liste de courses adaptée à toute la famille."
pubDate: '2026-12-08'
heroImage: '/blog/helofraiche.jpg'
---

Tous les dimanches, la même question : « qu'est-ce qu'on mange cette semaine ? ». Il faut trouver des plats qui plaisent à tout le monde, y compris aux enfants qui trient les légumes, éviter de refaire la même chose que la semaine dernière, puis écrire la liste de courses. **hélofraiche** s'occupe de tout ça à ma place.

## Ce qu'elle fait

- **Mes recettes** : je les importe depuis un PDF, une photo ou un simple texte copié-collé. L'appli pré-remplit la fiche (ingrédients, quantités, étapes) et je corrige ce qui doit l'être. La lecture se fait dans le navigateur, sans service payant.
- **Les groupes** : la famille, des amis… avec les adultes, les enfants et les préférences de chacun (pas épicé, sans légumes, tel ingrédient refusé).
- **La planification** : je choisis le nombre de repas, l'appli propose des recettes compatibles avec tout le monde, en évitant celles des semaines précédentes. Une recette ne plaît pas ? On la remplace en un clic.
- **La liste de courses** : quantités adaptées au groupe (un enfant compte pour une demi-portion), ingrédients fusionnés et rangés par rayon, à cocher au magasin.
- **Une liste partagée** : chaque liste a un lien secret qu'on peut envoyer à qui on veut, sans compte. Ce qui est coché sur un téléphone apparaît en direct sur les autres, et ça marche même sans réseau au fond du supermarché.
- **Les amis** : deux amis voient les recettes l'un de l'autre et peuvent les copier chez eux en un geste.
- **L'historique** de tous les plannings.

Et un petit bonus : on peut ajouter un chien ou un chat au groupe, et chaque recette indique si on peut leur donner les restes (oui, avec précaution, non), avec les ingrédients en cause. C'est un repère, pas un avis de vétérinaire.

On peut commencer sans compte, puis relier son compte Google plus tard sans perdre ce qu'on a saisi.

## Sous le capot

- **Vue 3** et **TypeScript** pour l'interface, avec Vite.
- **Hono** pour l'API, dans une fonction Netlify.
- **Supabase** pour la base de données (Postgres, avec des règles d'accès par utilisateur), la connexion Google et le temps réel de la liste partagée.
- **pdf.js** et **Tesseract.js** pour lire les recettes en PDF ou en photo, directement dans le navigateur.
- Hébergé sur **Netlify**. Tout tient dans les offres gratuites.

## L'essayer

L'appli est en ligne sur [helofraiche.robinmonteil.fr](https://helofraiche.robinmonteil.fr), gratuite et sans publicité. C'est un projet fait pour la maison, mais si ça peut vous éviter la corvée du dimanche soir, servez-vous.
