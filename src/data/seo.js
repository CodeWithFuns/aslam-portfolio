import { SITE_URL, profile, links, researchInterests } from './profile.js';
import { projects } from './projects.js';
import { thesis, conference } from './research.js';

export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const pages = {
  '/': {
    title: 'Aslam Ansari · Computer Science Researcher & AI Developer',
    description:
      'Aslam Ansari is a Computer Science researcher and AI developer at Khulna University working on knowledge graph validation, misinformation detection, and trustworthy AI.',
  },
  '/about': {
    title: 'About · Aslam Ansari',
    description:
      'From Nepal to Khulna University, Bangladesh: Aslam Ansari’s academic journey, education, and vision for trustworthy, accessible AI.',
  },
  '/research': {
    title: 'Research · Knowledge Graph Validation · Aslam Ansari',
    description:
      'Undergraduate thesis empirically evaluating eight knowledge graph validation algorithms across five datasets and five error categories, plus an accepted ICWFM 2027 extended abstract.',
  },
  '/projects': {
    title: 'Projects · Aslam Ansari',
    description:
      'Case studies of Prohori AI, AI Movie Recommender, TruthLens, a Bangla chatbot for farmers, and the Khulna University Career Club website.',
  },
  '/leadership': {
    title: 'Leadership · Aslam Ansari',
    description:
      'President of the Nepalese Association of Khulna University and Vice President of the Khulna University Career Club.',
  },
  '/achievements': {
    title: 'Achievements · Aslam Ansari',
    description:
      'Seed funding, poster presentation award, conference acceptance, MERN stack industrial training, and certifications.',
  },
  '/contact': {
    title: 'Contact · Aslam Ansari',
    description: 'Contact Aslam Ansari for research collaboration, graduate admissions, or AI projects. Download the academic CV.',
  },
};

for (const p of projects) {
  pages[`/projects/${p.slug}`] = {
    title: `${p.title} · Case Study · Aslam Ansari`,
    description: `${p.title}: ${p.summary}`.slice(0, 300),
    image: p.images[0]?.src,
  };
}

export const routes = Object.keys(pages);

export function getMeta(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return pages[path] || {
    title: 'Page not found · Aslam Ansari',
    description: 'The page you were looking for does not exist.',
    noindex: true,
  };
}

const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: profile.name,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  email: `mailto:${profile.email}`,
  jobTitle: 'Computer Science Researcher',
  description: profile.summary,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Khulna University' },
  nationality: { '@type': 'Country', name: 'Nepal' },
  knowsAbout: researchInterests,
  knowsLanguage: profile.languages,
  sameAs: [links.linkedin, links.github],
};

export function getJsonLd(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const graph = [
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: profile.name, author: { '@id': `${SITE_URL}/#person` } },
    person,
  ];
  if (path === '/research') {
    graph.push({
      '@type': 'Thesis',
      name: thesis.title,
      author: { '@id': `${SITE_URL}/#person` },
      sourceOrganization: { '@type': 'CollegeOrUniversity', name: 'Khulna University' },
      inSupportOf: 'B.Sc. in Computer Science and Engineering',
    });
    graph.push({
      '@type': 'ScholarlyArticle',
      name: conference.title,
      author: conference.authors.map((a) => ({ '@type': 'Person', name: a.name })),
      isPartOf: { '@type': 'Event', name: conference.venue, startDate: '2027-01-24', endDate: '2027-01-26', location: conference.place },
    });
  }
  if (path.startsWith('/projects/')) {
    const p = projects.find((x) => `/projects/${x.slug}` === path);
    if (p)
      graph.push({
        '@type': 'CreativeWork',
        name: p.title,
        description: p.summary,
        contributor: { '@id': `${SITE_URL}/#person` },
        keywords: p.stack.join(', '),
        url: `${SITE_URL}${path}`,
      });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
