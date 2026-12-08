// Highlights of Robin's LinkedIn profile, shown on /about.
// Keep this in sync with https://www.linkedin.com/in/robinmonteil/

export const LINKEDIN_URL = 'https://www.linkedin.com/in/robinmonteil/';

export interface Experience {
	role: string;
	company: string;
	period: string;
	summary?: string;
	highlights?: string[];
}

export const headline =
	'Full-stack developer for 15 years, co-founder of Allo-Media (Uh!ive).';

export const summary: string[] = [
	'I design and run web products deployed at large companies. My main achievement is Allo-Media’s call-tracking JavaScript snippet and its ingestion backend, which I built and ran with full autonomy: code embedded on the websites of clients such as Orpi, Engie, La Poste, TotalEnergies, Butagaz and Wojo, which add up to several million visitors a month, and a TypeScript / PostgreSQL / Redis backend that matches a browsing session with an incoming phone call in real time.',
	'Writing code that runs on that kind of website teaches things you don’t learn elsewhere: reliability when you don’t control the runtime, performance when every millisecond shows, and the art of talking with the other side’s tech team when an integration gets stuck.',
	'I was also Allo-Media’s CTO for four years, leading a team of 8, before suggesting myself that we hire a more experienced profile when the company needed one. Today I lead a front-end team of 3 developers.',
	'What I enjoy: building things end to end, owning the architecture, talking directly with clients and users, and asking how something will be used before asking how to code it. People often call me a “customer-minded developer”, and I take it as a compliment.',
];

export const lookingFor =
	'Autonomous teams, a broad scope, and products with real users.';

export const outsideWork =
	'A self-hosted homelab on Docker Compose (Home Assistant, nginx, Pi-hole, Frigate for video detection) with hand-written automations and a few hardware hacks, including a reprogrammed IKEA button.';

export const experiences: Experience[] = [
	{
		role: 'Lead Front-end Developer',
		company: 'Allo-Media (Uh!ive)',
		period: 'Jan 2023 – present',
		summary:
			'Leading a front-end team of 3 developers within a 9-person tech team, and responsible for technical choices and front-end architecture across all products.',
		highlights: [
			'Introduced generative AI into the team’s workflow, framed by per-project conventions in the monorepo and by tooling (ESLint, strict typing, unit and component tests) rather than by instructions alone.',
		],
	},
	{
		role: 'Full-Stack Engineer',
		company: 'Allo-Media (Uh!ive)',
		period: 'Jan 2018 – Dec 2022',
		summary:
			'Built and ran the call-tracking solution, client snippet and ingestion backend, with full autonomy.',
		highlights: [
			'JavaScript snippet embedded on client websites that swaps phone numbers on the fly to route calls through Allo-Media’s infrastructure, on sites totalling several million visitors a month.',
			'TypeScript / PostgreSQL / Redis backend matching web browsing sessions with incoming calls, and linking them to the rest of the platform.',
			'Plugin system to bring in third-party data from client scripts and databases.',
			'Deployed for around twenty clients, including Orpi, Engie, La Poste, TotalEnergies, Butagaz and Wojo.',
			'Alongside: PHP / MySQL work on the call reporting platform, internal APIs in Elixir and Python, Elm interfaces, Docker infrastructure.',
		],
	},
	{
		role: 'CTO',
		company: 'Allo-Media',
		period: 'Jan 2013 – Dec 2017',
		summary:
			'Led the company’s tech during its growth phase, with a team of 8 across development, IT and design: hiring, architecture and team organisation. Kicked off the call-tracking project. When growth called for it, I proposed and supported hiring a more experienced CTO, and moved on to a technical expert role.',
	},
	{
		role: 'Co-founder & Developer',
		company: 'Allo-Media',
		period: 'May 2011 – Jan 2013',
		summary:
			'Co-founded the company with 4 others, as the team’s only professional developer. Built the platform that manages calls received by clients (PHP / MySQL, Asterisk telephony), a web-editable call scenario engine with a telecom engineer, and led a 2-person team on technical SEO for the company’s online directories.',
	},
	{
		role: 'Web Developer',
		company: 'Wake Me Up',
		period: 'Apr 2011 – Oct 2011',
		summary:
			'Built or contributed to many websites, including the information request back office of UFC Que Choisir and the Relais & Châteaux website.',
	},
	{
		role: 'Web Developer',
		company: 'Docteur Plus',
		period: 'Nov 2008 – Aug 2009',
		summary: 'Built task automation tools.',
	},
	{
		role: 'Co-founder & Developer',
		company: 'High-Area.net',
		period: 'Jun 2007 – Jan 2008',
		summary:
			'Non-profit game server rental website, with 150+ customers when we handed it over to others for lack of time.',
	},
];

export const skills: string[] = [
	'TypeScript',
	'Vue',
	'Node.js',
	'PostgreSQL',
	'Redis',
	'Docker',
	'Elixir',
	'Python',
	'Elm',
	'PHP',
	'MySQL',
	'Team leadership',
	'Software architecture',
];
