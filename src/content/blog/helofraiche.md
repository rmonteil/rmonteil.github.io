---
title: 'hélofraiche, the week''s meals picked in two minutes'
description: "A small web app that plans the week's meals from my own recipes and produces a shopping list suited to the whole family."
pubDate: '2026-12-08'
heroImage: '/blog/helofraiche.jpg'
---

Every Sunday, the same question: "what are we eating this week?". You have to find dishes everyone likes, including the kids who pick out the vegetables, avoid repeating last week's meals, then write the shopping list. **hélofraiche** does all of that for me.

## What it does

- **My recipes**: I import them from a PDF, a photo or plain pasted text. The app pre-fills the recipe (ingredients, quantities, steps) and I fix whatever needs fixing. Reading happens in the browser, with no paid service.
- **Groups**: family, friends… with adults, children and everyone's preferences (not spicy, no vegetables, a disliked ingredient).
- **Planning**: I choose the number of meals, the app suggests recipes that work for everyone, avoiding the ones from previous weeks. Don't like a recipe? Swap it in one click.
- **Shopping list**: quantities adjusted to the group (a child counts as half a portion), ingredients merged and sorted by aisle, to tick off in the store.
- **A shared list**: each list has a secret link you can send to anyone, no account needed. What gets ticked on one phone shows up live on the others, and it even works without signal at the back of the supermarket.
- **Friends**: two friends can see each other's recipes and copy them into their own in one tap.
- **History** of every past plan.

And a small bonus: you can add a dog or a cat to a group, and each recipe tells you whether you can give them the leftovers (yes, with caution, no), with the ingredients involved. It's a rule of thumb, not veterinary advice.

You can start without an account, then link your Google account later without losing anything.

The app itself is in French.

## Under the hood

- **Vue 3** and **TypeScript** for the interface, with Vite.
- **Hono** for the API, in a Netlify Function.
- **Supabase** for the database (Postgres, with per-user access rules), Google sign-in and the live updates of the shared list.
- **pdf.js** and **Tesseract.js** to read recipes from PDFs or photos, right in the browser.
- Hosted on **Netlify**. Everything fits in the free tiers.

## Try it

The app is live at [helofraiche.robinmonteil.fr](https://helofraiche.robinmonteil.fr), free and ad-free. It's a project built for home, but if it can spare you the Sunday evening chore, help yourself.
