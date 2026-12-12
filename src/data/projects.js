import prohoriScanner from '../assets/img/prohori-scanner.webp';
import prohoriCard from '../assets/img/prohori-card.webp';
import movieResults from '../assets/img/movie-results.webp';
import movie2 from '../assets/img/movie-2.webp';
import movie3 from '../assets/img/movie-3.webp';
import movie4 from '../assets/img/movie-4.webp';
import buli1 from '../assets/img/buli-robot.webp';
import buli2 from '../assets/img/buli-robot-2.webp';
import buli3 from '../assets/img/buli-robot-3.webp';
import kucc from '../assets/img/kucc-website.webp';
import quiz1 from '../assets/img/quiz-1.webp';
import quiz2 from '../assets/img/quiz-2.webp';
import calc1 from '../assets/img/calc-1.webp';
import calc2 from '../assets/img/calc-2.webp';
import { projectLogos, prohoriFunding } from './projectMedia.js';

// Projects in the agreed priority order. Contribution statements follow the
// CV, SOP, and questionnaire; team vs. individual work is stated explicitly.
// Technology overviews list supplied stack items without inferring connections.

export const projectFilters = ['All', 'AI & ML', 'Web', 'Mobile', 'Desktop', 'Hardware'];

export const projects = [
  {
    slug: 'prohori-ai',
    title: 'Prohori AI',
    logo: projectLogos.prohori,
    fundingEvidence: prohoriFunding,
    tagline: 'AI-based rumor scanner for misinformation and fact verification',
    tags: ['AI & ML', 'Web'],
    kind: 'Team project',
    highlight: 'BDT 30,000 seed funding',
    summary:
      'An AI-powered tool that detects rumors and misinformation through automated content analysis and fact verification.',
    motivation:
      'Misinformation is a growing problem across South Asia. In Nepal, limited access to fact-checking resources and uneven digital literacy make online claims hard to verify, especially in underserved communities. Prohori AI was the team’s first practical response: a scanner people can paste suspicious content into.',
    solution:
      'An AI-powered rumor scanner for automated content analysis and fact verification. The supplied stack includes transformer-based language models, OpenRouter API, and a web search API.',
    contribution: {
      scope: 'Team project',
      points: [
        'Explored AI technologies and experimented with different APIs during the early stages of development.',
        'Worked on integrating external AI services into the application.',
      ],
      note: 'The seed funding was awarded to the project team.',
    },
    stack: ['React.js', 'Python', 'FastAPI', 'MongoDB', 'Transformer-based language models', 'OpenRouter API', 'Web Search API'],
    architecture: {
      caption: 'Project technologies listed in the supplied sources.',
      layers: [
        { name: 'Interface', nodes: ['React.js'] },
        { name: 'Backend tools', nodes: ['FastAPI', 'Python'] },
        { name: 'AI tools', nodes: ['Transformer-based language models', 'OpenRouter API', 'Web Search API'] },
        { name: 'Data', nodes: ['MongoDB'] },
      ],
    },
    achievements: [
      'Seed funding of BDT 30,000 awarded to the project team.',
    ],
    learned:
      'Practical experience of API integration and of applying AI to a real-world misinformation problem: the starting point for TruthLens and, later, the thesis.',
    images: [
      { src: prohoriCard, alt: 'Prohori AI scanner panel with Text, Link, File, Image and Video tabs and an Analyze Content button', caption: 'Scanner panel: multi-input analysis with an English/Bangla toggle.' },
      { src: prohoriScanner, alt: 'Full Prohori AI screen including the Prohori guide assistant', caption: 'Full screen with the in-app Prohori guide.' },
    ],
    links: [],
  },
  {
    slug: 'ai-movie-recommender',
    title: 'AI Movie Recommender',
    tagline: 'AI-powered recommendation system on the .NET platform',
    tags: ['AI & ML', 'Desktop'],
    kind: 'Team project',
    highlight: 'Third Place, Poster Presentation',
    summary:
      'A desktop application that recommends films from a search query, with movie details, an integrated chatbot, and trailer playback.',
    motivation:
      'Applying AI-powered recommendation to film discovery in a .NET desktop application.',
    solution:
      'A .NET desktop application: the user enters a title and receives a grid of related recommendations. Each film opens a detail view with release date, rating, genres, cast, and synopsis; a built-in chatbot answers movie questions, and a trailer view provides playback. The interface includes a theme toggle.',
    contribution: {
      scope: 'Team project · three developers',
      points: [
        'Co-developed the application with Habibur Rahman and Mukesh Kumar Mandal (CSE 22 batch, Khulna University), as credited in the application itself.',
        'Built under the supervision of Professor Dr. Kazi Masudul Alam.',
      ],
    },
    stack: ['.NET', 'Recommender systems'],
    architecture: null,
    features: ['Search-based recommendations', 'Movie detail view', 'Movie chatbot', 'Trailer playback', 'Theme toggle'],
    achievements: ['Third Place, Poster Presentation, awarded to the AI Movie Recommender team.'],
    presentationImages: [
      {
        src: '/AI_Movie_Recommender/explaining.jpg', width: 800, height: 1067, fit: 'contain', loading: 'lazy',
        alt: 'Aslam Ansari discussing the AI Movie Recommender poster with a professor while holding a laptop',
        caption: 'Explaining the AI Movie Recommender project to a professor. Student contact details are masked for privacy.',
      },
    ],
    recognitionImages: [
      {
        src: '/AI_Movie_Recommender/certificate.jpg', width: 800, height: 564, fit: 'contain', loading: 'lazy',
        alt: 'Certificate of Achievement issued to Aslam Ansari for third position in project showcasing with AI Movie Recommender',
        caption: 'Certificate recognizing third position in project showcasing for AI Movie Recommender.',
      },
      {
        src: '/AI_Movie_Recommender/prize_receiving.jpg', width: 1280, height: 960, fit: 'contain', loading: 'lazy',
        alt: 'Aslam Ansari and another recipient receiving a certificate from presenters at the award ceremony',
        caption: 'Prize-receiving photograph for the AI Movie Recommender project.',
      },
    ],
    images: [
      { src: movieResults, alt: 'AI Movie Recommender results grid for the query Interstellar', caption: 'Recommendations for “Interstellar”.' },
      { src: movie2, alt: 'Movie details window showing release date, rating, genres and cast', caption: 'Detail view with metadata and synopsis.' },
      { src: movie3, alt: 'Movie chatbot window answering a request for crime thriller films', caption: 'Integrated movie chatbot.' },
      { src: movie4, alt: 'Trailer playback view with upcoming films below', caption: 'Trailer playback and upcoming releases.' },
    ],
    links: [{ label: 'Source code', href: 'https://github.com/CodeWithFuns/MovieRecommendarApp' }],
  },
  {
    slug: 'truthlens',
    title: 'TruthLens',
    logo: projectLogos.truthlens,
    tagline: 'Multimodal misinformation and deepfake intelligence platform',
    tags: ['AI & ML', 'Web', 'Mobile'],
    kind: 'Academic project',
    highlight: 'Text · image · video',
    summary:
      'A web and mobile platform that detects misinformation and deepfakes across text, images, and videos, returning evidence-based authenticity assessments.',
    motivation:
      'Generative AI increasingly blurs the line between synthetic and authentic media. Building on Prohori AI, TruthLens set out to bring several detection capabilities into one place, with affordability and accessibility as explicit design objectives.',
    solution:
      'A web and mobile platform integrating deep learning and AI-assisted text verification for misinformation and deepfake detection across text, images, and videos. The supplied technology stack is listed below.',
    contribution: {
      scope: 'Primary contributor',
      points: [
        'Developed the integrated AI-powered platform combining misinformation and deepfake detection capabilities.',
        'Integrated AI models and services for text verification, image analysis, and video deepfake detection in a unified system.',
        'Treated affordability and accessibility as design constraints throughout.',
      ],
    },
    stack: ['React.js', 'React Native', 'Expo', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'PyTorch', 'EfficientNet-B0', 'OpenRouter API'],
    architecture: {
      caption: 'Project technologies listed in the supplied sources.',
      layers: [
        { name: 'Interface tools', nodes: ['React.js', 'Tailwind CSS', 'React Native', 'Expo'] },
        { name: 'Backend tools', nodes: ['Node.js', 'Express.js', 'MongoDB'] },
        { name: 'AI tools', nodes: ['Python', 'PyTorch', 'EfficientNet-B0', 'OpenRouter API'] },
      ],
    },
    achievements: [],
    learned: 'A deeper understanding of AI system integration, and the realisation that a confident AI answer is only as trustworthy as the evidence behind it.',
    walkthrough: [
      {
        label: 'Workspace', title: 'A unified review dashboard',
        description: 'The home workspace brings together text, image and video review shortcuts, analysis counts and recent activity. These screenshots document the interface: displayed counts and model outputs are captured examples, not validated usage or detection accuracy. Account identifiers are masked for privacy.',
        images: [
          {
            src: '/Truthlens/truthlens01.png', width: 1778, height: 875, fit: 'natural', loading: 'lazy',
            alt: 'TruthLens dashboard with review shortcuts, analysis counts and recent activity; account identifiers masked',
            caption: 'Dashboard with entry points for text, image and video review, alongside saved analysis activity.',
          },
        ],
      },
      {
        label: 'Text verification', title: 'A claim and its explanation',
        description: 'The text-analysis screen presents the submitted claim, an assessment label, an explanatory response and a confidence estimate. The screenshot records one application response without independently validating its assessment.',
        images: [
          {
            src: '/Truthlens/truthlens02.png', width: 1680, height: 855, fit: 'natural', loading: 'lazy',
            alt: 'TruthLens text-verification screen showing submitted text, a Supported label, an explanation and a confidence estimate',
            caption: 'Text-verification example with the submitted claim, generated explanation and confidence panel.',
          },
        ],
      },
      {
        label: 'Media review', title: 'Image and video analysis views',
        description: 'The image view pairs the submitted image with a predicted label and class-confidence panel. The video view displays analyzed frames and their scores, alongside a separate decision-confidence indicator described in the interface as a threshold-distance heuristic.',
        images: [
          {
            src: '/Truthlens/truthlens03.png', width: 1644, height: 818, fit: 'natural', loading: 'lazy',
            alt: 'TruthLens image-verification view showing a submitted group photograph and a real-confidence panel',
            caption: 'Image-review example with the application’s predicted label and confidence; the image’s authenticity is not independently verified here.',
          },
          {
            src: '/Truthlens/truthlens04.png', width: 1683, height: 804, fit: 'natural', loading: 'lazy',
            alt: 'TruthLens video-verification view with eight displayed frames, per-frame scores and a decision-confidence panel',
            caption: 'Video-review example showing frame scores and a separate decision-confidence heuristic, rather than a calibrated fake probability.',
          },
        ],
      },
      {
        label: 'Interface design', title: 'Plan selection',
        description: 'The plans screen presents Free, Premium and Enterprise tiers as part of the application interface. Live billing, current pricing and availability of the listed plan features have not been verified.',
        images: [
          {
            src: '/Truthlens/truthlens05.png', width: 1879, height: 877, fit: 'natural', loading: 'lazy',
            alt: 'TruthLens plans interface with Free, Premium and Enterprise columns, prices, feature lists and upgrade buttons',
            caption: 'Captured plan-selection design; prices, limits and listed services are shown as interface content.',
          },
        ],
      },
    ],
    images: [],
    links: [],
  },
  {
    slug: 'bangla-chatbot-for-farmers',
    title: 'Bangla Chatbot for Farmers',
    tagline: 'Raspberry Pi-based conversational agent, “Buli”',
    tags: ['AI & ML', 'Hardware'],
    kind: 'Academic project',
    highlight: 'Raspberry Pi 4',
    summary:
      'A Bangla-language conversational chatbot on a Raspberry Pi 4 that helps farmers access agricultural information through natural language.',
    motivation:
      'The aim was to let farmers access agricultural information simply by asking, in Bangla, through natural-language conversation.',
    solution:
      'A Bangla-language conversational chatbot developed using Raspberry Pi 4 to help farmers access agricultural information. The prototype is housed in the “Buli” (বুলি) robot enclosure shown below.',
    contribution: {
      scope: 'Academic project',
      points: ['Developed the Bangla-language conversational chatbot on Raspberry Pi 4.'],
    },
    stack: ['Raspberry Pi 4', 'Bangla natural language interaction'],
    architecture: null,
    achievements: [],
    images: [
      { src: buli1, alt: 'Cardboard robot enclosure for the Bangla chatbot, labelled Buli in Bangla script', caption: 'The “Buli” robot enclosure.' },
      { src: buli2, alt: 'The Buli chatbot robot on a desk in a university lab', caption: 'Prototype in the lab.' },
      { src: buli3, alt: 'Two cardboard robots, including Buli, displayed on a cabinet', caption: 'Displayed alongside a second prototype.' },
    ],
    links: [],
  },
  {
    slug: 'kucc-website',
    title: 'Khulna University Career Club Website',
    tagline: 'Official website of the Khulna University Career Club',
    tags: ['Web'],
    kind: 'Developed and deployed',
    highlight: 'Live: kuccofficial.com',
    summary: 'Developed and deployed the official website of the Khulna University Career Club.',
    motivation:
      'Part of my work in the club’s leadership, alongside organising university-level events, competitions, workshops, and seminars.',
    solution: 'A website built with React.js and Vite, deployed at kuccofficial.com.',
    contribution: {
      scope: 'Developer',
      points: ['Developed and deployed the club’s official website (kuccofficial.com).'],
    },
    stack: ['React.js', 'Vite'],
    architecture: null,
    achievements: [],
    images: [{ src: kucc, alt: 'Home page of the Khulna University Career Club website', caption: 'kuccofficial.com home page.' }],
    links: [{ label: 'Visit kuccofficial.com', href: 'https://www.kuccofficial.com' }],
  },
];

// Small earlier exercises kept from the previous site.
export const earlierWork = [
  {
    title: 'Interactive Quiz',
    text: 'A responsive quiz app with a countdown timer, instant feedback, and score tracking.',
    href: 'https://codewithfuns.github.io/Interactive_Quiz/',
    images: [quiz2, quiz1],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Basic Calculator',
    text: 'A clean, responsive calculator supporting basic arithmetic operations.',
    href: 'https://codewithfuns.github.io/Basic_Calculator/',
    images: [calc2, calc1],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
