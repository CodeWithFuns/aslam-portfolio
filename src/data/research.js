// Research content. Only facts stated in the CV, SOP, and questionnaire are
// used. The names of the eight algorithms, the five datasets, the five error
// categories, and all numeric results are NOT in the supplied documents and
// are therefore deliberately not shown (see docs/Missing_Assets.md).

export const thesis = {
  title:
    'Empirical Evaluation of Knowledge Graph Validation Techniques Across Multiple Datasets and Error Categories',
  type: 'Undergraduate thesis · Khulna University',
  supervisor: 'Dr. Md Zahidul Islam',
  supervisorTitle: 'Associate Professor, Khulna University',
  framing:
    'An empirical comparison of existing validation techniques: the contribution is a systematic evaluation that helps match methods to problems, not a new validation algorithm.',
  question: 'Which knowledge graph validation techniques suit which kinds of errors and data?',
  motivation:
    'Knowledge graphs can complement large language models by supplying structured knowledge for factual grounding, but only if the graph itself is accurate. Before a graph can be trusted to ground an AI system, its errors have to be found, and choosing a validation technique requires evidence about where each one works.',
  counts: [
    { value: 8, label: 'existing validation algorithms', detail: 'implemented, tested, and compared' },
    { value: 5, label: 'datasets', detail: 'for cross-dataset applicability' },
    { value: 5, label: 'error categories', detail: 'evaluated for error-specific suitability' },
    { value: 4, label: 'methodological families', detail: 'rule mining · reasoning · embeddings · anomaly detection' },
  ],
  contribution: [
    'Implemented, tested, and comparatively evaluated eight existing knowledge graph validation algorithms.',
    'Worked across rule-mining, reasoning, embedding-based, and anomaly-detection approaches.',
    'Ran systematic experiments using balanced accuracy as the primary evaluation metric.',
    'Analyzed comparative performance, cross-dataset applicability, and error-specific suitability.',
  ],
  objectives: [
    'Evaluate eight existing knowledge graph validation algorithms across five datasets.',
    'Examine cross-dataset applicability and suitability for five error categories.',
    'Use a consistent experimental workflow across rule-mining, reasoning, embedding-based, and anomaly-detection approaches.',
  ],
  scope:
    'The study evaluates existing validation techniques across knowledge graph datasets and error categories. Dataset, algorithm, and error-category names have not been supplied for publication; only the verified counts and methodological families are shown.',
};

// General background on each family (textbook definitions, not thesis results).
export const methodFamilies = [
  {
    id: 'rules',
    name: 'Rule mining',
    summary:
      'Learns logical patterns that usually hold in the graph, then flags facts that violate them.',
    example: 'If most people born in a city are citizens of that city’s country, a contradicting fact is suspicious.',
  },
  {
    id: 'reasoning',
    name: 'Reasoning',
    summary:
      'Applies schema or ontology constraints, such as domain, range, and disjointness, to detect logical inconsistencies.',
    example: 'A fact giving a city a date of birth breaks the expected type of that relation.',
  },
  {
    id: 'embeddings',
    name: 'KG embeddings',
    summary:
      'Represents entities and relations as vectors and scores how plausible each fact is within the learned geometry.',
    example: 'Facts that sit far from where the model expects them receive low plausibility scores.',
  },
  {
    id: 'anomaly',
    name: 'Anomaly detection',
    summary:
      'Treats errors as statistical outliers, identifying facts or patterns that deviate from the rest of the graph.',
    example: 'A numeric value far outside the usual range for a relation is flagged for review.',
  },
];

export const studyPipeline = [
  {
    id: 'data',
    step: '01',
    title: '5 datasets',
    text: 'Knowledge graphs with differing characteristics, chosen to study cross-dataset applicability.',
  },
  {
    id: 'errors',
    step: '02',
    title: '5 error categories',
    text: 'Distinct kinds of erroneous facts, evaluated separately to study error-specific suitability.',
  },
  {
    id: 'algorithms',
    step: '03',
    title: '8 algorithms · 4 families',
    text: 'Existing validation techniques spanning rule mining, reasoning, KG embeddings, and anomaly detection.',
  },
  {
    id: 'workflow',
    step: '04',
    title: 'Experimental workflow',
    text: 'Implement and test the existing techniques, then conduct systematic experiments across datasets and error categories using balanced accuracy as the primary evaluation metric.',
  },
];

export const conference = {
  authors: [
    { name: 'Aslam Ansari', presenting: true, self: true },
    { name: 'Abhisek Paul' },
    { name: 'Mukesh Kumar Mandal' },
  ],
  title:
    'Flood Impact Assessment Model for Coastal Bangladesh: Integrating Predictive Uncertainty and Community Vulnerability',
  venue: '11th International Conference on Water and Flood Management (ICWFM 2027)',
  place: 'Dhaka, Bangladesh',
  dates: '24–26 January 2027',
  presentation: '24 January 2027',
  presentationISO: '2027-01-24',
  status: 'Extended abstract accepted',
  role: 'Presenting author',
  reflection:
    'When communities depend on a model, its uncertainty matters as much as its prediction.',
};
