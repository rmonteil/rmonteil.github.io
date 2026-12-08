---
title: 'Home Assistant Companion, my home in the GNOME top bar'
description: "A GNOME Shell extension that shows Home Assistant sensors in the top bar and lets you control your home without leaving your desktop."
pubDate: '2026-12-08'
heroImage: '/blog/gnome-ha-companion.jpg'
---

I use [Home Assistant](https://www.home-assistant.io/) for home automation, and I spend a good part of my days on Ubuntu. On the phone, the official app links the two very well. On the computer, I had to open a browser tab to turn off a light or check the temperature. Hence this extension for GNOME Shell (versions 45 to 50).

## What it does

- **In the top bar**: the entities of my choice (temperature, front door, motion sensor…), with their icon and value, updated in real time.
- **A menu** to control the house: turn things on and off, set brightness or volume with a slider, open the blinds, change the thermostat target, run a scene. Entities can be grouped by room, with a small graph of the last 24 hours next to sensors.
- **Cameras**: live video in the menu, or an image refreshed every two seconds.
- **Rules** like "when motion is detected and it's night, make the icon blink red and open the camera card". An entity can also show up only when a rule asks for it, for example the entrance motion sensor only when someone is there.
- **A card** that opens under the entity, with the camera, a graph or other entities and their controls.
- **Assist**: type a sentence ("turn off the kitchen") right in the menu.
- **Keyboard shortcuts** for any action, available anywhere in GNOME.
- **The computer as a Home Assistant device**, just like the phone: it receives notifications with their buttons, and reports a few sensors (screen locked, user active, suspended, battery). Enough to write an automation like "I leave my desk, turn off the office".
- **Automatic switching** between Home Assistant's internal and external URL depending on the Wi-Fi network, like the Android app.

The preferences look like GNOME Settings, with search, suggestions while typing and a settings export. The access token is kept in the GNOME keyring, and the extension is translated into French.

## Under the hood

It's a classic GNOME Shell extension, in **JavaScript** (GJS), with **libadwaita** for the preferences. It connects to the Home Assistant WebSocket API and only subscribes to the entities in use, without polling the server. It uses **NetworkManager** to know whether you're at home and **libsecret** for the token. Home Assistant's Material Design icons are included.

## Try it

The code is on [GitHub](https://github.com/rmonteil/gnome-ha-companion), under the GPL. The README explains how to install it (a `make install` is enough) and set it up. It's a personal project built for my own home, but it should work with any Home Assistant setup.
