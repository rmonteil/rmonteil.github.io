---
title: 'Thunes, une appli pour suivre son patrimoine sans rien envoyer sur internet'
description: "Livret A, PEA, assurance vie, crypto, immobilier, budget : une application de bureau qui rassemble tout, chiffrée et stockée uniquement sur mon ordinateur."
pubDate: '2026-12-08'
heroImage: '/blog/thunes.jpg'
---

Comme beaucoup de monde, j'avais mes économies éparpillées un peu partout : un Livret A d'un côté, un PEA de l'autre, une assurance vie, un peu de crypto, un crédit immobilier… Pour savoir où j'en étais, il fallait ouvrir cinq sites et remplir un tableur à la main. Les applis qui font ça existent, mais elles veulent presque toutes que je leur confie mes identifiants bancaires et mes données sur leurs serveurs.

**Thunes** est ma réponse à ça : une application de bureau (Ubuntu d'abord, mais aussi Mac et Windows) qui rassemble tout mon patrimoine, et qui ne l'envoie nulle part.

## Ce qu'elle fait

- **Une vue d'ensemble** : patrimoine net, son évolution, la répartition entre les placements, ce que j'épargne chaque mois et la prochaine échéance à ne pas rater.
- **Les comptes et placements** : livrets, PEA, compte-titres, assurance vie, PER, crypto. Pour un PEA, on peut saisir les lignes du portefeuille et la valeur se met à jour avec les cours du jour. On peut aussi comparer ses placements à « et si j'avais tout mis sur un Livret A ? ».
- **L'immobilier et les crédits** : valeur estimée du bien à partir des ventes réelles publiées par l'État (DVF), vrai tableau d'amortissement du prêt, calcul de la plus-value.
- **Le budget** : les opérations bancaires, rangées par catégorie avec des règles (« tout ce qui contient CARREFOUR va dans Courses »), le salaire, les factures pour un indépendant, le compte commun.
- **Les objectifs et projections** : plan d'épargne, indépendance financière, simulations de scénarios sur des milliers de trajectoires de marché, avec la fiscalité française.
- **La famille** : clauses bénéficiaires, donations, succession.
- **Des rappels** : versement PER avant le 31 décembre, déclaration d'impôts, les 8 ans d'une assurance vie…

Pour remplir tout ça, on peut glisser ses relevés (PDF, CSV, OFX) dans la fenêtre : Thunes les lit, vérifie que les soldes tombent juste au centime et montre un aperçu avant d'enregistrer quoi que ce soit. On peut aussi relier ses comptes bancaires par un agrégateur agréé (Enable Banking) et Coinbase, en lecture seule.

Il y a même un petit assistant, désactivé par défaut, à qui on pose des questions en français (« combien j'ai dépensé en restaurants en novembre ? »). Le modèle d'IA tourne sur l'ordinateur, il n'a accès qu'en lecture aux mêmes calculs que les écrans et chaque chiffre de sa réponse est vérifié.

## Mes données restent chez moi

C'est le principe de base de l'appli : pas de serveur, pas de compte en ligne. Tout est stocké dans une base SQLite chiffrée (SQLCipher, AES-256), dont la clé est dérivée du mot de passe principal. Revers de la médaille : si on oublie le mot de passe, personne ne peut le retrouver.

## Sous le capot

- **Rust** pour le cœur : la base chiffrée, les calculs, la lecture des relevés PDF, la synchronisation bancaire. Les montants sont stockés en centimes entiers, jamais en nombres à virgule.
- **Tauri 2** pour en faire une application de bureau légère.
- **SvelteKit (Svelte 5)** et **ECharts** pour l'interface et les graphiques.

L'interface est en français, puisque l'appli vise l'épargne et la fiscalité françaises.

## L'essayer

Le code est sur [GitHub](https://github.com/rmonteil/thunes), sous licence MIT, et la page de présentation sur [thunes.robinmonteil.fr](https://thunes.robinmonteil.fr). Les installateurs (`.deb`, `.dmg`, `.exe`) sont dans les [Releases](https://github.com/rmonteil/thunes/releases/latest), et l'appli se met ensuite à jour toute seule. Sur Mac et Windows, elle n'est pas signée : le système râle au premier lancement, c'est normal.

C'est un projet perso, fait d'abord pour mes propres besoins. Il n'a pas vocation à remplacer un conseiller, mais il m'aide déjà à y voir beaucoup plus clair.
