// Knowledge graph connecting research, projects, and expertise.
// Node positions are hand-placed (viewBox 1010 × 640) for legibility: with
// 18 nodes a curated layout reads better than a force simulation.
// Every edge reflects a documented relationship (technology stack, research
// topic, or stated motivation in the SOP). Three node types only, so the
// categorical palette stays colour-blind safe; each type also has its own
// shape and every node carries a text label.

export const nodeTypes = {
  hub: { label: 'Central theme' },
  research: { label: 'Research', shape: 'circle' },
  project: { label: 'Project', shape: 'square' },
  skill: { label: 'Expertise', shape: 'diamond' },
};

export const nodes = [
  {
    id: 'trust',
    type: 'hub',
    label: 'Trustworthy AI',
    text: 'The thread running through everything: building intelligent systems people can trust, where reliability and evidence matter as much as capability.',
  },
  // Research
  {
    id: 'thesis',
    type: 'research',
    label: 'KG validation thesis',
    text: 'Empirical evaluation of eight existing knowledge graph validation algorithms across five datasets and five error categories.',
    to: '/research',
  },
  {
    id: 'icwfm',
    type: 'research',
    label: 'ICWFM 2027 abstract',
    text: 'Flood impact assessment for coastal Bangladesh, integrating predictive uncertainty and community vulnerability. Presenting author.',
    to: '/research#conference',
  },
  // Projects
  { id: 'prohori', type: 'project', label: 'Prohori AI', text: 'Team-built AI rumor scanner; BDT 30,000 seed funding.', to: '/projects/prohori-ai' },
  { id: 'truthlens', type: 'project', label: 'TruthLens', text: 'Web and mobile platform for misinformation and deepfake detection across text, images, and video.', to: '/projects/truthlens' },
  { id: 'movie', type: 'project', label: 'AI Movie Recommender', text: '.NET recommendation app with chatbot; third place, poster presentation.', to: '/projects/ai-movie-recommender' },
  { id: 'buli', type: 'project', label: 'Bangla Chatbot', text: 'Raspberry Pi 4 conversational agent helping farmers access agricultural information in Bangla.', to: '/projects/bangla-chatbot-for-farmers' },
  { id: 'kucc', type: 'project', label: 'KUCC Website', text: 'Official Khulna University Career Club website, built with React.js and Vite.', to: '/projects/kucc-website' },
  // Expertise
  { id: 'kg', type: 'skill', label: 'Knowledge graphs', text: 'Structured knowledge that can ground AI systems, provided the graph itself is accurate.' },
  { id: 'eval', type: 'skill', label: 'Empirical evaluation', text: 'Systematic experiments across knowledge graph datasets and error categories, using balanced accuracy as the primary metric.' },
  { id: 'llm', type: 'skill', label: 'Language models', text: 'Transformer-based language models and OpenRouter API are listed among the technologies used in applied projects.' },
  { id: 'misinfo', type: 'skill', label: 'Misinformation detection', text: 'Automated content analysis and evidence-based verification of claims.' },
  { id: 'vision', type: 'skill', label: 'Deepfake detection', text: 'Integrated image analysis and video deepfake detection capabilities in TruthLens.' },
  { id: 'uncert', type: 'skill', label: 'Predictive uncertainty', text: 'Modelling how confident a prediction is, which matters when communities depend on it.' },
  { id: 'recsys', type: 'skill', label: 'Recommender systems', text: 'AI-powered recommendation, applied to film discovery.' },
  { id: 'nlp', type: 'skill', label: 'Bangla NLP', text: 'Natural-language interaction in Bangla for accessible information.' },
  { id: 'fullstack', type: 'skill', label: 'Full-stack engineering', text: 'React, React Native, Node.js, Express, FastAPI, MongoDB, and .NET.' },
  { id: 'embedded', type: 'skill', label: 'Embedded systems', text: 'Deploying conversational AI on a Raspberry Pi 4.' },
];

export const edges = [
  ['trust', 'thesis'],
  ['trust', 'icwfm'],
  ['trust', 'misinfo'],
  ['trust', 'kg'],
  ['thesis', 'kg'],
  ['thesis', 'eval'],
  ['kg', 'llm'], // future direction: KG-grounded LLMs
  ['icwfm', 'uncert'],
  ['prohori', 'misinfo'],
  ['prohori', 'llm'],
  ['prohori', 'fullstack'],
  ['truthlens', 'misinfo'],
  ['truthlens', 'vision'],
  ['truthlens', 'llm'],
  ['truthlens', 'fullstack'],
  ['movie', 'recsys'],
  ['movie', 'fullstack'],
  ['buli', 'nlp'],
  ['buli', 'embedded'],
  ['nlp', 'llm'], // both natural-language processing
  ['kucc', 'fullstack'],
];

// [x, y, label side: t | b | l | r]
export const layout = {
  eval: [96, 84, 'b'],
  kg: [400, 78, 't'],
  llm: [640, 78, 't'],
  nlp: [880, 78, 't'],
  thesis: [250, 196, 'l'],
  prohori: [770, 196, 'r'],
  buli: [930, 206, 'b'],
  trust: [430, 318, 'b'],
  misinfo: [620, 310, 'b'],
  embedded: [930, 336, 'b'],
  icwfm: [250, 440, 'l'],
  truthlens: [720, 430, 'r'],
  fullstack: [890, 480, 'b'],
  vision: [540, 490, 'b'],
  uncert: [96, 560, 'b'],
  recsys: [560, 600, 'b'],
  movie: [740, 590, 'b'],
  kucc: [940, 600, 'b'],
};
