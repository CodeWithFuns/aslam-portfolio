import presidentCard from '../assets/img/lead-president.webp';
import vicePresidentCard from '../assets/img/lead-vice-president.webp';
import { prohoriFunding } from './projectMedia.js';

// Leadership, achievements, and the academic/professional journey.
// Unconfirmed award contexts and dates are omitted pending owner evidence.

export const leadership = [
  {
    role: 'President',
    org: 'Nepalese Association of Khulna University',
    status: 'Current',
    term: 'Executive Committee 2026',
    image: { src: presidentCard, alt: 'Official announcement card: Aslam Ansari, President, Nepalese Association of Khulna University, Executive Committee 2026' },
    summary:
      'Leading the association of Nepalese students at Khulna University has taught me to lead a student community far from home.',
    points: [],
  },
  {
    role: 'Vice President',
    org: 'Khulna University Career Club',
    status: 'Current',
    term: 'Executive Board 2026–27',
    image: { src: vicePresidentCard, alt: 'Official announcement card: Aslam Ansari, Vice President, Khulna University Career Club, Executive Board 2026–27' },
    summary: 'Part of the executive leadership of the university’s career club.',
    points: [
      'Organized university-level events and competitions; led student engagement and promotion.',
      'Hosted and supported workshops, seminars, and technology-related events.',
    ],
  },
  {
    role: 'Research and Development Secretary',
    org: 'Khulna University Career Club',
    status: 'Former',
    summary: 'Previously served as R&D Secretary, working to foster innovation and professional growth among members.',
    points: ['Developed and deployed the club’s official website, kuccofficial.com.'],
    link: { label: 'Case study', to: '/projects/kucc-website' },
  },
  {
    role: 'Campus Ambassador',
    org: 'English Olympiad · Walton Digitech · Lexicon (British Council) · BizBattle',
    status: 'Multiple programmes',
    summary: 'Represented multiple organisations and national events on campus.',
    points: [],
  },
];

export const achievementTypes = ['All', 'Awards', 'Research', 'Training', 'Certification'];

export const achievements = [
  {
    type: 'Awards',
    title: 'Seed Funding: BDT 30,000',
    org: 'Prohori AI',
    text: 'Awarded to the team project Prohori AI, an AI-based rumor scanner for misinformation and fact verification.',
    to: '/projects/prohori-ai#funding',
    evidence: { preview: prohoriFunding.images[0], count: prohoriFunding.images.length },
    team: true,
  },
  {
    type: 'Awards',
    title: 'Third Place, Poster Presentation',
    org: 'AI Movie Recommender',
    text: 'Awarded for the AI Movie Recommender, a team-built AI-powered recommendation application on .NET.',
    to: '/projects/ai-movie-recommender',
    team: true,
  },
  {
    type: 'Research',
    title: 'Extended Abstract Accepted: ICWFM 2027',
    org: '11th International Conference on Water and Flood Management, Dhaka',
    year: '2027',
    text: 'Presenting author of “Flood Impact Assessment Model for Coastal Bangladesh”, scheduled for presentation on 24 January 2027.',
    to: '/research#conference',
  },
  {
    type: 'Training',
    title: 'Industrial Training: MERN Stack Development',
    org: 'Appstick · Khulna, Bangladesh',
    year: '10 Dec 2025 – 5 Jan 2026',
    text: 'Trained in full-stack web application development using MongoDB, Express.js, React.js, and Node.js.',
  },
  {
    type: 'Certification',
    title: 'Full Stack Web Development',
    org: 'Apna College',
    year: 'Completed',
    text: 'Completed course in full-stack web development.',
  },
];

// Journey timeline (About page). Dates are those stated in the sources.
export const journey = [
  {
    when: 'Early years',
    title: 'School and college in Nepal',
    text: 'Watching people travel long distances for manual government services raised a lasting question: what would it take for technology to make essential systems reliable and accessible to everyone?',
    place: 'Nepal',
    kind: 'education',
  },
  {
    when: 'January 2023',
    title: 'Computer Science and Engineering at Khulna University',
    text: 'Chose Bangladesh for its competitive public-university system and academic culture, and to study among talented, motivated peers, far from home.',
    place: 'Khulna, Bangladesh',
    kind: 'education',
  },
  {
    when: 'Project milestone',
    title: 'AI Movie Recommender: third place',
    text: 'A team-built .NET recommendation app placed third in a poster presentation.',
    kind: 'project',
    to: '/projects/ai-movie-recommender',
  },
  {
    when: 'Project milestone',
    title: 'Prohori AI: seed funding',
    text: 'The team’s AI rumor scanner received BDT 30,000 in seed funding, turning a concern about misinformation into applied AI work.',
    kind: 'project',
    to: '/projects/prohori-ai',
  },
  {
    when: 'Dec 2025 – Jan 2026',
    title: 'MERN stack industrial training at Appstick',
    text: 'Full-stack web development with MongoDB, Express.js, React.js, and Node.js.',
    kind: 'training',
  },
  {
    when: 'Final year',
    title: 'Thesis on knowledge graph validation',
    text: 'An empirical evaluation of eight knowledge graph validation algorithms across five datasets and five error categories, supervised by Dr. Md Zahidul Islam.',
    kind: 'research',
    to: '/research',
  },
  {
    when: 'December 2026',
    title: 'Undergraduate requirements completed',
    text: 'All academic requirements completed; final-semester results pending.',
    kind: 'education',
  },
  {
    when: '24 January 2027',
    title: 'Presenting at ICWFM 2027',
    text: 'Scheduled to present an accepted extended abstract on flood impact assessment for coastal Bangladesh in Dhaka.',
    kind: 'research',
    to: '/research#conference',
    upcoming: true,
  },
  {
    when: 'Next',
    title: 'Master’s in Computer Science',
    text: 'Research on trustworthy, evidence-grounded, and computationally efficient AI; then work as an AI researcher or engineer, and a PhD.',
    kind: 'future',
    upcoming: true,
  },
];

export const vision = [
  {
    horizon: 'Short term',
    text: 'Complete a research-based Master’s in Computer Science, then work as an AI researcher or engineer building reliable, intelligent systems.',
  },
  {
    horizon: 'Long term',
    text: 'Pursue a PhD and contribute to scientific research and higher education, becoming the first person in my family to earn a doctorate.',
  },
  {
    horizon: 'For Nepal',
    text: 'Help build intelligent public services and affordable, accessible AI for underserved communities; promote digital literacy against misinformation; create research opportunities for Nepalese students; and translate research into practice through technology entrepreneurship.',
  },
];
