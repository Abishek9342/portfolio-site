export const profile = {
  name: 'Abishek S',
  role: 'AI Engineer',
  email: 'abisheksridharan.work@gmail.com',
  github: 'https://github.com/Abishek9342',
  linkedin: 'https://www.linkedin.com/in/abishek-sridharan-7272562a5/',
  kaggle: 'https://www.kaggle.com/abishek9324',
  huggingface: 'https://huggingface.co/abishek-aiml',
  whatsappNumber: '919342764046',
  resumeUrl: '/Abishek-resume.pdf',
  resumeDate: 'December 2026',
};

// WhatsApp DM link with a friendly prefilled message (used by Contact).
const WHATSAPP_PREFILL = "Hi Abishek, I saw your portfolio and I'd like to connect.";
export const whatsappUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_PREFILL)}`;

// Descriptions use **double asterisks** for the key result, rendered bold
// (see RichText.tsx).
export type WorkProject = {
  title: string;
  tags: string[];
  summary: string; // the one or two lines everyone sees; the full story is in stories.ts
  link?: string;
  made: string; // finishes the sentence "How I built ..."
  result?: string; // work projects: the outcome, said plainly
  figure?: { value: string; label: string }; // a job's main project: its number, set large
};

// His own projects each have a working demo (components/demos, matched by id) and all their links.
export type OwnProject = WorkProject & {
  id: 'ada' | 'translate' | 'playroom';
  links: { label: string; href: string }[];
  facts?: string[]; // how it was made, from the model cards
};

export type Experience = {
  company: string;
  role: string;
  dates: string;
  projects: WorkProject[];
};

export const experience: Experience[] = [
  {
    company: 'Pothys Retail Pvt Ltd',
    role: 'AI Engineer',
    dates: 'Jul 2026 – Present',
    projects: [
      {
        title: 'Finance Operations Platform',
        made: 'the platform',
        result: 'The finance team works in it every day',
        figure: { value: '13', label: 'finance areas in one platform' },
        tags: ['FastAPI', 'React 19', 'PostgreSQL', 'GCP', 'Microsoft Graph'],
        summary:
          "The company's finance automation platform, built and run end to end: **about 20 reconciliation engines**, from bank statements to tax filings.",
      },
      {
        title: 'Reconciliation and Compliance Engines',
        made: 'the matching engines',
        result: 'Matches bills with the tax portal in minutes',
        tags: ['Python', 'Pandas', 'SAP OData', 'OCR'],
        summary:
          'Matches SAP purchases with the official GST record (GSTR-2B) **in minutes**, reconciles inter-company ledgers, and validates bank statements and about 10 payment channels.',
      },
      {
        title: 'LLM Finance Assistant and Agents',
        made: 'the assistant',
        result: 'Answers questions, acts only when you confirm',
        tags: ['LLM Function Calling', 'Agentic AI', 'FastAPI'],
        summary:
          'Answers finance questions from live data and acts **only after the user confirms**. AI explains, code calculates, and a second model checks the first.',
      },
      {
        title: 'End-to-End Work Automation Agent',
        made: 'the work agent',
        result: 'Does office tasks, asks before it sends',
        tags: ['Agentic AI', 'FastAPI', 'Playwright', 'Function Calling'],
        summary:
          'Staff describe a task in plain words and the agent carries it out with **54 tools**, stopping for approval before anything is sent or changed.',
      },
    ],
  },
  {
    company: 'CobuildX.ai',
    role: 'AI Engineer',
    dates: 'Apr 2025 – Jun 2026',
    projects: [
      {
        title: 'truAI: Legal RAG Platform',
        made: 'the legal assistant',
        result: 'Legal answers that show their sources',
        figure: { value: '~40%', label: 'less manual legal review' },
        tags: ['FastAPI', 'React', 'LangChain', 'AWS Lambda'],
        summary:
          'Legal research answers grounded in citations, with the first words in **under a second**. Binding law is always marked apart from guidance.',
      },
      {
        title: 'Lead Management MCP Server',
        made: 'the sales assistant',
        result: 'An AI assistant for the sales team',
        tags: ['AWS Lambda', 'MCP', 'Claude', 'EventBridge'],
        summary:
          'An MCP server on AWS Lambda that gives Claude **8 tools** for B2B sales. It finds the right people, scores the company and sets the reminder, work that **used to be done by hand**.',
        link: 'https://github.com/Abishek9342/lead-management',
      },
      {
        title: 'truScanner (open source, PyPI)',
        made: 'the scanner',
        result: 'Finds private data in code, on your own machine',
        tags: ['Python', 'AWS Bedrock', 'Ollama'],
        summary:
          'An open-source command-line tool that finds **300+ patterns of personal and financial data** in code. It runs offline by default, with an optional AI pass.',
        link: 'https://pypi.org/project/truscanner',
      },
      {
        title: 'WarpX: AI Collaborative Workspace',
        made: 'the memory',
        result: 'AI memory at about 60% lower cost',
        tags: ['React', 'FastAPI', 'Supabase'],
        summary:
          'A two-level LLM memory that keeps long-term context while **cutting per-message token cost by ~60%**.',
      },
    ],
  },
];

export const education = { degree: 'B.Tech in Artificial Intelligence and Data Science', school: 'Mepco Schlenk Engineering College', dates: '2021 – 2025' };

export const ownProjects: OwnProject[] = [
  {
    id: 'ada',
    title: 'ADA: Tamil and English Speech Models',
    made: 'the speech model',
    tags: ['PyTorch', 'Whisper', 'CTranslate2', 'Hugging Face', 'Python'],
    summary:
      'Turns Tamil and English speech into text on a normal laptop, with no GPU and no internet. **Press play and check it yourself.**',
    link: 'https://huggingface.co/abishek-aiml/ada-stt-tamil-244m',
    facts: ['Trained on 539 hours of speech', '253 MB download', '2.5x faster than real time on a laptop CPU'],
    links: [
      { label: 'Hugging Face', href: 'https://huggingface.co/abishek-aiml/ada-stt-tamil-244m' },
      { label: 'PyPI', href: 'https://pypi.org/project/ada-speech' },
    ],
  },
  {
    id: 'translate',
    title: 'ADA-Translate Paalam: Tamil and English Translation',
    made: 'the translator',
    tags: ['PyTorch', 'IndicTrans2', 'CTranslate2', 'Hugging Face', 'Python'],
    summary:
      'Translates what people actually say, mistakes and all. **On spoken-style text it scores higher than models up to 15 times bigger. Read the answers side by side.**',
    link: 'https://huggingface.co/collections/abishek-aiml/ada-translate-paalam-6b25066e630f7725a80e952c',
    facts: ['Trained on 233,844 sentence pairs', '220 MB for each direction', 'Every test answer published'],
    links: [
      { label: 'Hugging Face', href: 'https://huggingface.co/collections/abishek-aiml/ada-translate-paalam-6b25066e630f7725a80e952c' },
      { label: 'PyPI', href: 'https://pypi.org/project/ada-translate' },
    ],
  },
];

// Shown small, after the work. The game itself only appears inside its story.
export const funProjects: OwnProject[] = [
  {
    id: 'playroom',
    title: 'Playroom: Multiplayer Games App',
    made: 'the games',
    tags: ['React', 'Cloudflare Workers', 'Durable Objects', 'D1', 'WebRTC'],
    summary:
      'Five games, live rooms with a code, voice chat, and a server that checks every move.',
    links: [
      { label: 'Code', href: 'https://github.com/Abishek9342/Playroom' },
    ],
  },
];

export const skillGroups: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL'] },
  {
    label: 'AI & LLMs',
    items: ['Machine learning', 'NLP', 'Anthropic Claude', 'LangChain', 'AWS Bedrock', 'Google Vertex AI', 'RAG', 'LLM Agents', 'Ollama', 'PyTorch', 'TensorFlow', 'Whisper', 'CTranslate2', 'Hugging Face', 'Vector embeddings'],
  },
  { label: 'Applied AI & data', items: ['Function calling', 'Fine-tuning', 'Speech to text', 'Translation', 'Computer vision', 'OCR', 'Pandas', 'Playwright', 'Real-time apps'] },
  {
    label: 'Backend & APIs',
    items: ['FastAPI', 'Pydantic', 'SQLAlchemy', 'Alembic', 'MCP', 'REST', 'OAuth 2.0', 'JWT', 'Microsoft Graph', 'SAP OData'],
  },
  { label: 'Frontend', items: ['React', 'TypeScript', 'React Query', 'Vite', 'Tailwind CSS'] },
  { label: 'Databases', items: ['PostgreSQL', 'Supabase', 'DynamoDB', 'ChromaDB'] },
  { label: 'Cloud & DevOps', items: ['GCP', 'AWS', 'AWS Lambda', 'API Gateway', 'EventBridge', 'Cloudflare Workers', 'Docker', 'nginx', 'Linux', 'GitHub Actions', 'Git'] },
  { label: 'Testing', items: ['Pytest', 'Locust'] },
];

// Everything published, grouped by where it lives. The page shows one rounded download total per platform
// (owner's choice: no counts on individual items); stats-worker/ keeps the totals fresh.
// Datasets are never listed one by one (owner, 2026-12-22): one row links to the profile's own dataset page.
export type PublishedItem = {
  title: string;
  kind: string;
  detail: string;
  link: string;
  run?: { command: string; output: string[] }; // packages: what they really printed
};
export type Platform = {
  id: 'huggingface' | 'kaggle' | 'pypi';
  name: string;
  url: string;
  countLabel: string;
  items: PublishedItem[];
  facts?: { value: string; label: string }[]; // results from the datasets' own pages, also on the resume
};

export const paper = {
  name: 'YOLO-ASCA',
  title: 'A Rule-Based Framework for Identifying Safety Risks in Construction Management',
  venue: 'WiSPNET 2025, Chennai',
  link: 'https://ieeexplore.ieee.org/document/11005349/',
  // From the published abstract.
  gist: 'A camera model that spots safety gear on a building site, even when it is small or half hidden, then checks what it sees against the written safety rules.',
  results: [
    { value: '+5.4%', label: 'precision, so fewer false alarms' },
    { value: '+12.1%', label: 'recall, so fewer misses' },
    { value: '+12.2%', label: 'speed' },
  ],
};

const HF = 'https://huggingface.co/abishek-aiml/';

export const platforms: Platform[] = [
  {
    id: 'huggingface',
    name: 'Hugging Face',
    url: profile.huggingface,
    countLabel: 'downloads, all time',
    items: [
      {
        title: 'ADA-Translate, Tamil to English',
        kind: 'Model',
        detail: 'Paalam release. Handles raw speech-to-text output.',
        link: HF + 'ada-translate-ta-en-200m',
      },
      {
        title: 'ADA-Translate, English to Tamil',
        kind: 'Model',
        detail: 'Paalam release. The other direction, same package.',
        link: HF + 'ada-translate-en-ta-200m',
      },
      {
        title: 'ADA-STT Tamil v1.0',
        kind: 'Model',
        detail: 'Tamil and English speech-to-text that runs on a laptop CPU.',
        link: HF + 'ada-stt-tamil-244m',
      },
      {
        title: 'ADA-STT Tamil v0.1',
        kind: 'Model',
        detail: 'Tamil only. 78 MB and about 3 times faster.',
        link: HF + 'ada-stt-tamil-74m',
      },
      {
        title: 'Datasets',
        kind: 'See all',
        detail: 'Tamil speech and translation, for testing and training.',
        link: HF + 'datasets',
      },
    ],
  },
  {
    id: 'kaggle',
    name: 'Kaggle',
    url: profile.kaggle,
    countLabel: 'dataset downloads, all time',
    facts: [
      { value: '2,202', label: 'agent runs in my benchmark of how AI agents fail' },
      { value: '94.4%', label: 'of true pairs found when invoices are typed differently' },
      { value: '99.2%', label: 'precision when one payment covers many bills' },
    ],
    items: [
      {
        title: 'Datasets',
        kind: 'See all',
        detail: 'AI agent failures, invoice and payment matching, student placement and Tamil speech.',
        link: profile.kaggle + '/datasets',
      },
      {
        title: 'ADA-STT Tamil',
        kind: 'Model',
        detail: 'v0.1 of the speech model, ready to attach to a notebook.',
        link: 'https://www.kaggle.com/models/abishek9324/ada-stt-tamil',
      },
    ],
  },
  {
    id: 'pypi',
    name: 'PyPI',
    url: 'https://pypi.org/project/ada-speech',
    countLabel: 'downloads, last 180 days',
    // Output from real runs of the published packages on 2026-12-22 (truscanner's report is shortened to its findings).
    items: [
      {
        title: 'ada-speech',
        kind: 'Package',
        detail: 'Speech to text, from a file.',
        link: 'https://pypi.org/project/ada-speech',
        run: { command: 'ada-stt pyramid.mp3 --model abishek-aiml/ada-stt-tamil-244m', output: ['கீசாவில் உள்ள பெரிய பிரமிடு இன்றும் நிலைத்திருக்கும் ஏழு அதிசயங்களில் ஒன்றாகும்'] },
      },
      {
        title: 'ada-translate',
        kind: 'Package',
        detail: 'Tamil and English translation, no PyTorch needed.',
        link: 'https://pypi.org/project/ada-translate',
        run: { command: 'ada-translate "my train is late by twenty minutes"', output: ['என் ரயில் இருபது நிமிடங்கள் தாமதமாகிவிட்டது'] },
      },
      {
        title: 'truscanner',
        kind: 'Package',
        detail: 'Finds personal data left in code, offline by default.',
        link: 'https://pypi.org/project/truscanner',
        run: { command: 'truscanner scan demo', output: ['Total Findings: 4', 'Line 4: Email Address', 'Line 5: Phone Number', 'Line 6: Date of Birth', 'Line 7: Credit Card Number'] },
      },
    ],
  },
];
