/**
 * Emily's resume, shown on the About page. Sections render in this order, and
 * entries within a section in the order listed (newest first).
 */
export interface Entry {
	date: string;
	title: string;
	org?: string;
	link?: string;
	location?: string;
	description?: string;
}

export interface Section {
	title: string;
	entries: Entry[];
}

export const intro =
	'I’m an Associate Director & Leadership Advisor at The Siegfried Group in San Francisco, and president of the University of San Francisco’s Recent Graduate Alumni Association.';

export const linkedin = 'https://www.linkedin.com/in/emilymdaza/';

/** Ways to reach Emily, shown as icons on the home page (same as her dot.cards). */
export const contact = {
	linkedin,
	email: 'emily.daza@siegfriedgroup.com',
	phone: '+16502016693'
};

/** A short intro for the home page, condensed from Emily's LinkedIn bio. */
export const bio =
	'I’m an Associate Director and Leadership Advisor at The Siegfried Group in San Francisco, where I help clients navigate complex business challenges. Outside of work, I lead the University of San Francisco’s Recent Graduate Alumni Association. I care about service, continuous growth, and helping people and organizations do their best work.';

export const sections: Section[] = [
	{
		title: 'Work',
		entries: [
			{
				date: '2026 – present',
				title: 'Associate Director & Leadership Advisor',
				org: 'The Siegfried Group',
				link: 'https://www.siegfriedgroup.com',
				location: 'San Francisco, CA',
				description: 'I help clients work through complex business challenges.'
			},
			{
				date: '2023 – 2026',
				title: 'Senior Associate, Financial Markets and Real Estate',
				org: 'PwC',
				link: 'https://www.pwc.com',
				location: 'San Francisco Bay Area',
				description:
					'I joined as an associate in 2023, and was promoted to experienced associate in 2024 and senior associate in 2025.'
			},
			{
				date: '2022',
				title: 'Tax Intern, Private Client Services',
				org: 'Andersen',
				link: 'https://www.andersen.com',
				location: 'San Francisco, CA'
			},
			{
				date: '2021 – 2023',
				title: 'Cash Office & Guest Services',
				org: 'Target',
				location: 'San Francisco Bay Area'
			}
		]
	},
	{
		title: 'Leadership',
		entries: [
			{
				date: '2025 – present',
				title: 'Alumni Board of Directors Representative',
				org: 'University of San Francisco',
				description: 'I represent the Recent Graduate Alumni Association on the alumni board.'
			},
			{
				date: '2024 – present',
				title: 'President, Recent Graduate Alumni Association',
				org: 'University of San Francisco',
				description:
					'I lead a community for alumni from the past decade, with professional development, workshops, and networking events.'
			},
			{
				date: '2023 – present',
				title: 'Alumni Mentor',
				org: 'University of San Francisco',
				description: 'I mentor USF students through the Alumni Mentor Program.'
			}
		]
	},
	{
		title: 'Features',
		entries: [
			{
				date: '2024',
				title: 'Emily Daza ’23: Hilltop Campus to Finance Career',
				org: 'University of San Francisco Magazine',
				link: 'https://www.usfca.edu/news/emily-daza',
				description:
					'A profile of my path from campus leadership and mentorship at USF to a career in finance.'
			}
		]
	},
	{
		title: 'Education',
		entries: [
			{
				date: '2019 – 2023',
				title: 'BSBA, Finance and Management, Economics minor',
				org: 'University of San Francisco',
				link: 'https://www.usfca.edu',
				location: 'San Francisco, CA',
				description:
					'I graduated summa cum laude with a 4.0 GPA, and was a member of Alpha Sigma Nu and Beta Gamma Sigma. My honors include the Dean’s Honor Roll, University Scholar, the A.A. Berti Award for Outstanding Scholarship, and the Father Flynn Award. I also co-founded the USFCA Craft Club and served as its treasurer.'
			}
		]
	},
	{
		title: 'Certifications',
		entries: [
			{ date: '2025', title: 'Leading an AI-Powered Future', org: 'Wharton Online' },
			{
				date: '2025',
				title: 'Certified Associate in Project Management (CAPM) Exam Prep',
				org: 'Project Management Institute'
			},
			{ date: '2023', title: 'Career Essentials in Generative AI', org: 'Microsoft' },
			{
				date: '2021',
				title: 'PreMBA Essentials for Professionals',
				org: 'Imperial Business School',
				description: 'Accounting, finance, maths, and data analysis.'
			},
			{
				date: '2020',
				title: 'Foundations of AI',
				org: 'IBM',
				description: 'AI for Everyone and Introduction to Watson AI.'
			}
		]
	}
];
