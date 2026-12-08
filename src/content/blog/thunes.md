---
title: 'Thunes, an app to track your net worth without sending anything online'
description: "Savings accounts, PEA, life insurance, crypto, real estate, budget: a desktop app that brings everything together, encrypted and stored only on my computer."
pubDate: '2026-12-08'
heroImage: '/blog/thunes.jpg'
---

Like a lot of people, I had my savings scattered all over the place: a Livret A here, a PEA there, a life insurance contract, a bit of crypto, a mortgage… To know where I stood, I had to open five websites and fill in a spreadsheet by hand. Apps that do this exist, but almost all of them want my bank credentials and my data on their servers.

**Thunes** is my answer to that: a desktop app (Ubuntu first, but also Mac and Windows) that brings my whole net worth together, and sends it nowhere.

## What it does

- **An overview**: net worth, how it changes over time, how it is split between investments, how much I save each month and the next deadline not to miss.
- **Accounts and investments**: savings accounts, PEA, brokerage account, life insurance, PER, crypto. For a PEA, you can enter the portfolio positions and the value updates with the day's prices. You can also compare your investments with "what if I had put everything in a Livret A?".
- **Real estate and loans**: estimated value of a property based on the actual sales published by the French government (DVF), a real amortization schedule for the loan, capital gain calculation.
- **Budget**: bank transactions, sorted into categories with rules ("anything containing CARREFOUR goes to Groceries"), salary, invoices for freelancers, the joint account.
- **Goals and projections**: savings plan, financial independence, scenario simulations over thousands of market paths, with French taxation.
- **Family**: life insurance beneficiary clauses, gifts, inheritance.
- **Reminders**: PER contribution before December 31, tax returns, the 8-year mark of a life insurance contract…

To fill all this in, you can drop your statements (PDF, CSV, OFX) into the window: Thunes reads them, checks that the balances add up to the cent and shows a preview before saving anything. You can also connect your bank accounts through a licensed aggregator (Enable Banking) and Coinbase, read-only.

There is even a small assistant, off by default, that you can ask questions in plain language ("how much did I spend on restaurants in November?"). The AI model runs on the computer, it only has read access to the same calculations as the screens, and every number in its answer is checked.

## My data stays with me

That's the core principle of the app: no server, no online account. Everything is stored in an encrypted SQLite database (SQLCipher, AES-256), whose key is derived from the master password. The flip side: if you forget the password, nobody can recover it.

## Under the hood

- **Rust** for the core: the encrypted database, the calculations, reading PDF statements, bank sync. Amounts are stored as integer cents, never as floating-point numbers.
- **Tauri 2** to turn it into a lightweight desktop app.
- **SvelteKit (Svelte 5)** and **ECharts** for the interface and the charts.

The interface is in French, since the app targets French savings products and French tax rules.

## Try it

The code is on [GitHub](https://github.com/rmonteil/thunes), under the MIT license, and the landing page is at [thunes.robinmonteil.fr](https://thunes.robinmonteil.fr). Installers (`.deb`, `.dmg`, `.exe`) are in the [Releases](https://github.com/rmonteil/thunes/releases/latest), and the app then updates itself. On Mac and Windows it isn't signed: the system complains on first launch, that's expected.

It's a personal project, built first for my own needs. It isn't meant to replace a financial advisor, but it already helps me see things much more clearly.
