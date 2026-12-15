---
title: 'Robliv, to keep track of the books on my shelves'
description: "A personal library app for books and comics: scan the barcodes in a row, series are detected automatically, and everything syncs through my own Google Drive."
pubDate: '2026-12-15'
heroImage: '/blog/robliv.jpg'
---

At home, books and comics are everywhere: in the living room, in the kids' bedrooms, in boxes in the attic. I never remember whether we already have volume 12 of a series, who I lent that novel to, or which shelf a book ended up on. I used to keep all this in an existing catalog app, but I wanted something faster to fill in, that works offline, and that keeps my data with me. So I built **Robliv**.

## What it does

- **Burst scanning**: point the camera at the barcodes one after the other, and each book is added without touching the screen. Duplicates are flagged right away, so you know if you already have it.
- **Book details filled in on their own**: title, author, publisher, summary, number of pages and cover, from the Bibliothèque nationale de France, Google Books and Open Library. If no cover is found, you can take a photo of the book.
- **Automatic series**: volumes of the same series are grouped together and sorted, which is very handy for comics. An optional alert can even tell you when a new volume of a series you own comes out.
- **Who and where**: each book has an owner (me, the kids, relatives) and a location (living room, bedroom, attic…), suggested as you type and usable as filters.
- **Loans**: lend a book to someone, see which ones are out and which are late, and get a reminder on Android on the day it should come back.
- **Sorting, filters and search** across the whole library, plus **batch actions**: a long press to select several books and change their status, owner, series or location at once.
- **Statistics**: how many books, how many read, pages, loans, books added each month, top authors, series and locations.
- **Import and export**: import from Libib, export to CSV (for a spreadsheet or for Libib) or to a full JSON backup.

The interface is in French, and follows Material 3 so that it feels like a real Android app on a phone. On a large screen, the list and the book details sit side by side.

## My data stays with me

Robliv has no server. The library is stored on the device, and works fully offline. If you want to use it on several devices, you can turn on sync with Google Drive: the app then only asks for access to its own hidden folder in your Drive, where it keeps a single file, and can't see any of your other files. The only thing sent to the book services is the ISBN.

## Under the hood

- **Svelte 5**, **TypeScript** and **Vite**, as a PWA that can be installed from the browser.
- **Dexie** (IndexedDB) for local storage and **MiniSearch** for search.
- **Capacitor** to package the same app for Android, with **ML Kit** for barcode scanning. In the browser, scanning goes through the BarcodeDetector API, with a WebAssembly fallback.
- The business logic (ISBN, series, merging records, statistics, exports) is kept apart from the interface and covered by **Vitest** tests.
- Hosted on **GitHub Pages**. Each push to the main branch also builds a signed Android APK, and the app can download and install its own updates.

## Try it

The web app is at [robliv.robinmonteil.fr](https://robliv.robinmonteil.fr), and the code is on [GitHub](https://github.com/rmonteil/robliv). The Android APK is in the [Releases](https://github.com/rmonteil/robliv/releases/tag/android-latest). It's a personal project, built first for my own shelves, but it already replaced my old catalog app.
