---
title: 'Cinematch, to finally pick a movie as a group'
description: "Everyone swipes through movies and shows on their own, and the app shows what the whole group wants to watch."
pubDate: '2026-12-08'
heroImage: '/blog/cinematch.jpg'
---

We all know the scene: you sit down in front of the TV, scroll through the catalog for twenty minutes, nobody agrees, and you end up rewatching a movie you know by heart. **Cinematch** tries to fix that with a simple idea: everyone votes on their own phone, and the app finds what everyone likes.

## What it does

- **Swipe**: right for "Like", up for "Why not", left for "No thanks", down for "Already seen". And you can undo a vote.
- **Groups**: couple, roommates, friends, family. You invite the others with a link or a code, without them having to create an account: a first name is enough.
- **Matches**: "Everyone likes it", "Everyone's up for it", the best compromises, and a shared random draw when you still can't decide.
- **Movie night**: one member starts a 5, 10 or 15 minute countdown for the whole group. At the end, everyone sees the podium of the three best matches and you pick tonight's movie.
- **Alerts**: when the whole group likes the same title, everyone gets notified, even with the app closed.
- **Watched together**: after the movie, you file it in the group's list and everyone rates it. Well-rated genres then come up more often in the suggestions.
- **Shared filters**: movie or series, runtime, minimum rating, release year, age of the youngest viewers, genres, streaming services (Netflix, Prime Video, Disney+…) or mood (laugh, get scared, have a good cry, cozy night…).
- **An endless catalog**, with posters, summaries, age ratings and streaming availability in France, plus IMDb, Rotten Tomatoes and Metacritic ratings.
- **"Single phone" mode**, for when you pass the phone around on the couch, with kid profiles.

The interface is designed for phones first, and can be added to the home screen like a real app. It is in French.

## Under the hood

- A static site in plain **JavaScript**, with no framework and no build step.
- **Supabase** for the database (with access rules that keep each group private to its members), anonymous sign-in, real-time updates and server functions.
- **TMDB** for the catalog and streaming services, **OMDb** for ratings.
- **Web Push** for match alerts.
- Hosted on **Netlify**, with automatic deployment through GitHub Actions that first updates the database, then publishes the site.

Everything fits in the free tiers, which is plenty for a group of friends.

## Try it

The app is live at [cinematch.robinmonteil.fr](https://cinematch.robinmonteil.fr). Create a group, send the link to the people you watch TV with, and let the matches decide.
