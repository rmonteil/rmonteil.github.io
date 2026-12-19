// Données globales du site, utilisées par les balises meta, le JSON-LD et les flux RSS.

export const SITE_TITLE = 'Robin Monteil';
export const SITE_URL = 'https://www.robinmonteil.fr';

// Description par défaut (page d'accueil, flux RSS anglais) : 140-160 caractères.
export const SITE_DESCRIPTION =
	'Robin Monteil, full-stack developer for 15 years (Vue.js, TypeScript). I write about the apps I build on my own time: web, Android, GNOME and home automation.';

export const AUTHOR = {
	name: 'Robin Monteil',
	jobTitle: 'Full-stack developer',
	image: '/robin-monteil.jpg',
	// Profils qui désignent la même personne (JSON-LD sameAs et rel="me")
	sameAs: [
		'https://github.com/rmonteil',
		'https://www.linkedin.com/in/robinmonteil/',
		'https://keybase.io/robinmonteil',
	],
};

// Image de partage par défaut (1200×630), pour les pages sans image propre
export const DEFAULT_OG_IMAGE = { src: '/og-default.jpg', width: 1200, height: 630 };
