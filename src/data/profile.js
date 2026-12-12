// Core identity and contact details.
// Sources: Academic CV (Dec 2026), Statement of Purpose, personal questionnaire,
// and the previous version of this website. Phone number intentionally omitted.

export const SITE_URL = 'https://aslamansari.netlify.app';

export const profile = {
  name: 'Aslam Ansari',
  theme: 'Building intelligent systems people can trust.',
  roles: ['Computer Science Researcher', 'AI Developer', 'Technology Innovator'],
  affiliation: 'Computer Science and Engineering · Khulna University',
  location: 'Khulna, Bangladesh',
  origin: 'Nepal',
  email: 'aslamworlds@gmail.com',
  cv: '/Aslam_Ansari_CV.pdf',
  summary:
    'Early-career Computer Science and Engineering researcher working on artificial intelligence, machine learning, and knowledge graph validation. My undergraduate thesis empirically compared eight knowledge graph validation algorithms across five datasets and five error categories, and I build applied AI systems aimed at misinformation, from a seed-funded rumor scanner to a multimodal deepfake detection platform.',
  seeking:
    'Seeking a Master’s degree in Computer Science to research knowledge graphs, natural language processing, and applied AI.',
  languages: ['English', 'Nepali', 'Hindi', 'Bengali'],
};

export const links = {
  linkedin: 'https://www.linkedin.com/in/aslam-ansari-723342242/',
  github: 'https://github.com/CodeWithFuns',
  facebook: 'https://www.facebook.com/aslam.ansari.129887',
  instagram: 'https://www.instagram.com/as_lam_ansari/',
};

export const researchInterests = [
  'Artificial Intelligence and Machine Learning',
  'Knowledge Graphs and Knowledge Graph Validation',
  'Natural Language Processing',
  'Large Language Models and Retrieval-Augmented Generation',
  'Applied AI Systems',
];

export const education = [
  {
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'Khulna University',
    place: 'Khulna, Bangladesh',
    period: 'January 2023 – December 2026',
    notes: [
      'Academic requirements completed; final-semester results pending; degree not yet conferred.',
      'Expected final cumulative CGPA: 3.50+ / 4.00 across eight semesters (official CGPA pending).',
    ],
  },
];

// Grouped exactly as in the CV. No proficiency percentages by design.
export const skills = [
  { group: 'Programming languages', items: ['Python', 'JavaScript', 'Java', 'C', 'C++', 'C#'] },
  {
    group: 'AI and machine learning',
    items: [
      'PyTorch',
      'Transformer-based language models',
      'KG validation: rule mining, reasoning, KG embeddings, anomaly detection',
      'Recommender systems',
    ],
  },
  {
    group: 'Web and mobile',
    items: ['React.js', 'React Native', 'Node.js', 'Express.js', 'FastAPI', 'Tailwind CSS', 'HTML', 'CSS', '.NET'],
  },
  { group: 'Data', items: ['MongoDB'] },
  { group: 'Tools', items: ['Vite', 'Expo', 'OpenRouter API', 'Kaggle', 'Google Colab'] },
  { group: 'Hardware', items: ['Raspberry Pi 4'] },
];
