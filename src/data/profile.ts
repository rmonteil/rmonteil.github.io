// Highlights of Robin's LinkedIn profile, shown on /about.
// Keep this in sync with https://www.linkedin.com/in/robinmonteil/

export const LINKEDIN_URL = 'https://www.linkedin.com/in/robinmonteil/';

export interface Experience {
	role: string;
	company: string;
	period: string;
	location?: string;
	summary?: string;
}

export interface Education {
	school: string;
	degree: string;
	period?: string;
}

export const headline = '';

export const summary: string[] = [];

export const experiences: Experience[] = [];

export const education: Education[] = [];

export const skills: string[] = [];
