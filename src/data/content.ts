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
};

// WhatsApp DM link with a friendly prefilled message (used by Contact).
const WHATSAPP_PREFILL = "Hi Abishek, I saw your portfolio and I'd like to connect.";
export const whatsappUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_PREFILL)}`;

// Descriptions use **double asterisks** for the key result, rendered bold
// (see RichText in Experience.tsx).
export type WorkProject = {
  title: string;
  tags: string[];
  summary: string; // the one or two lines everyone sees
  description: string; // the full version, behind "Details"
  link?: string;
};

// His own projects also show three key facts and all their links.
export type OwnProject = WorkProject & {
  kind: string;
  facts: { value: string; label: string }[];
  links: { label: string; href: string }[];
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
        tags: ['FastAPI', 'React 19', 'PostgreSQL', 'GCP', 'Microsoft Graph'],
        summary:
          "The company's finance automation platform, built and run end to end: **about 20 reconciliation engines across 13 finance areas, used daily** by the finance team.",
        description:
          "Built and own the company's finance automation platform: **13 finance areas** with **about 20 reconciliation engines used daily** by the finance team, on **~245 API endpoints** and **about 1,000 automated tests**. Own the architecture, backend, frontend and production on Google Cloud, hardened with role-based access, JWT and Google sign-in, upload checks and rate limits. Statements and vendor notices go out through **Microsoft 365 (Graph API)** with certificate-based authentication and **rate-limited batch delivery**.",
      },
      {
        title: 'Reconciliation and Compliance Engines',
        tags: ['Python', 'Pandas', 'SAP OData', 'OCR'],
        summary:
          'Matches SAP purchases against GSTR-2B **in minutes**, reconciles inter-company ledgers, and validates bank statements and about 10 payment channels.',
        description:
          'Designed the engines behind the platform: a multi-level **GST input tax credit reconciliation** that matches SAP purchases against GSTR-2B **in minutes** and automates vendor compliance notices from the live SAP vendor master; **inter-company matching** across ledgers (n-way, same-sign and cross-ledger) with an audited manual-match screen; and validation of **bank statements and about 10 payment channels**, driven by **declarative configuration instead of per-format code**, with every total checked against its source.',
      },
      {
        title: 'LLM Finance Assistant and Agents',
        tags: ['LLM Function Calling', 'Agentic AI', 'FastAPI'],
        summary:
          'Answers finance questions from live data and acts **only after the user confirms**. AI explains, code calculates, and a second model checks the first.',
        description:
          "Built a conversational **LLM assistant** that answers finance questions from **live reconciliation data through function calling** and prepares actions that **run only after the user confirms them**, with that user's own permissions. The rule across the platform is **AI explains, code calculates**: deterministic code produces every figure, while the model triages daily reconciliation health, explains exceptions and ranks match candidates. Includes a **maker/checker agent**, where a second model verifies the first one's findings against the source data, and an **evaluation suite** for the assistant.",
      },
      {
        title: 'End-to-End Work Automation Agent',
        tags: ['Agentic AI', 'FastAPI', 'Playwright', 'Function Calling'],
        summary:
          'Staff describe a task in plain words and the agent carries it out with **54 tools**, stopping for approval before anything is sent or changed.',
        description:
          'Built a multi-user **work automation agent**: staff describe a task in plain words and it carries it out end to end with **54 tools**, running finance-platform modules as the signed-in user, pulling ERP reports through an outbound-only relay, analysing files in a **network-free Python sandbox**, browsing, and running schedules and triggers. Anything that sends or changes data **stops on an approval card that shows the real action**, outside text is fenced off against prompt injection, and a verifier model checks longer jobs. **300+ automated tests.**',
      },
    ],
  },
  {
    company: 'CobuildX.ai',
    role: 'AI Engineer',
    dates: 'Apr 2025 – Jun 2026',
    projects: [
      {
        title: 'Lead Management MCP Server',
        tags: ['AWS Lambda', 'MCP', 'Claude', 'EventBridge'],
        summary:
          'An MCP server on AWS Lambda that gives Claude **8 tools** for B2B sales and **removed the manual steps from outreach**.',
        description:
          'Built a **Model Context Protocol server on AWS Lambda** exposing **8 tools to Claude** for B2B sales automation: lead management, CRM filtering, ideal-customer-profile scoring (0 to 100) and contact enrichment through Apify with a Hunter.io fallback. Added a scheduled EventBridge worker for Slack reminders that **removed the manual steps from sales outreach**.',
        link: 'https://github.com/Abishek9342/lead-management',
      },
      {
        title: 'truAI: Legal RAG Platform',
        tags: ['FastAPI', 'React', 'LangChain', 'AWS Lambda'],
        summary:
          'Legal research answers grounded in citations, with the first words in under a second. **Cut manual legal review effort by ~40%.**',
        description:
          'Delivered a **DPDPA-compliant legal research platform** that streams answers with **sub-second first-token latency**, grounded in citations that separate binding statutes from non-binding guidance. Included an automated GitHub scanner for 300+ PII and cookie-compliance patterns, **reducing manual legal review effort by ~40%**.',
      },
      {
        title: 'truScanner (open source, PyPI)',
        tags: ['Python', 'AWS Bedrock', 'Ollama'],
        summary:
          'An open-source command-line tool that finds **300+ patterns of personal and financial data** in code, and runs fully offline.',
        description:
          'Built and **published an open-source CLI on PyPI** (v0.2.10) that scans codebases for **300+ patterns of personal and financial data**, such as social security numbers, card numbers and API keys, with a three-tier LLM fallback (AWS Bedrock, Ollama, local quantised models) so it **runs fully offline**.',
        link: 'https://pypi.org/project/truscanner',
      },
      {
        title: 'WarpX: AI Collaborative Workspace',
        tags: ['React', 'FastAPI', 'Supabase'],
        summary:
          'A two-level LLM memory that keeps long-term context while **cutting per-message token cost by ~60%**.',
        description:
          'Designed a **two-level LLM memory architecture** that summarises each thread into a channel-wide context store, so the assistant keeps long-term context while **cutting per-message token cost by ~60%** through summary caching.',
      },
    ],
  },
];

export const ownProjects: OwnProject[] = [
  {
    title: 'ADA: Tamil and English Speech Models',
    kind: 'Open-source AI model',
    tags: ['PyTorch', 'Whisper', 'CTranslate2', 'Hugging Face', 'Python'],
    summary:
      'A speech-to-text model for Tamil and English that runs on a normal laptop, with no GPU and no internet. On Tamil speakers it had never heard, it makes **less than half the errors of Whisper large-v3**, a model six times its size.',
    description:
      "Trained and released an **open-source speech-to-text model for Tamil and English** that runs on a normal laptop CPU, with no GPU and no internet. It is Whisper small (244M parameters) fine-tuned on **539 hours of public speech** and compressed to 253 MB. On Tamil speakers it never heard in training it gets **4 to 5% of characters wrong, against 11 to 14% for Whisper large-v3**, a model six times its size, and it transcribes **about 2.5 times faster than real time**. Published on Hugging Face and PyPI under the MIT licence.",
    link: 'https://huggingface.co/abishek-aiml/ada-stt-tamil-244m',
    // Kathbath test, speakers not in training (public model card).
    facts: [
      { value: '4.67%', label: 'of characters wrong on unseen Tamil speakers (Whisper large-v3: 11.33%)' },
      { value: '2.5x', label: 'faster than real time on a laptop CPU' },
      { value: '539 h', label: 'of public speech used for training' },
    ],
    links: [
      { label: 'Hugging Face', href: 'https://huggingface.co/abishek-aiml/ada-stt-tamil-244m' },
      { label: 'PyPI', href: 'https://pypi.org/project/ada-speech' },
    ],
  },
  {
    title: 'ADA-Translate Paalam: Tamil and English Translation',
    kind: 'Open-source AI model',
    tags: ['PyTorch', 'IndicTrans2', 'CTranslate2', 'Hugging Face', 'Python'],
    summary:
      'Two small models, one for each direction, that translate between Tamil and English on a laptop CPU. In translation-accuracy tests they **match or beat models up to 15 times their size**, and they are built to handle raw speech-to-text output.',
    description:
      "Trained and released **two open-source translation models**, Tamil to English and English to Tamil, behind one Python package that picks the direction by itself. Each has 200M parameters, is fine-tuned from AI4Bharat's IndicTrans2 on **233,844 human-translated sentence pairs**, and is compressed to about 220 MB. Half of the training text was shown the way speech-to-text writes it, with no punctuation and numbers as words, so the models cope with spoken input. On the chrF++ accuracy score they are **better than or level with NLLB-200, MADLAD-400 3B and SeamlessM4T v2 on every test**. All test sentences and model outputs are published, so anyone can check the results.",
    link: 'https://huggingface.co/collections/abishek-aiml/ada-translate-paalam-6b25066e630f7725a80e952c',
    // Public model cards; 0.064 s is Tamil to English, 0.128 s English to Tamil.
    facts: [
      { value: '200M', label: 'parameters in each model, against up to 3B in the models it was tested with' },
      { value: '0.13 s', label: 'or less per sentence on average, on a laptop CPU' },
      { value: '233,844', label: 'human-translated sentence pairs used for training' },
    ],
    links: [
      { label: 'Hugging Face', href: 'https://huggingface.co/collections/abishek-aiml/ada-translate-paalam-6b25066e630f7725a80e952c' },
      { label: 'PyPI', href: 'https://pypi.org/project/ada-translate' },
    ],
  },
  {
    title: 'Playroom: Multiplayer Games App',
    kind: 'Live web app',
    tags: ['React', 'Cloudflare Workers', 'Durable Objects', 'D1', 'WebRTC'],
    summary:
      'A phone-first games app where friends join a live room with a code and talk while they play. **The server is the referee**: it checks every move.',
    description:
      "Built and shipped a **mobile-first multiplayer games app** with five games: Word Chain, XO, Patches, 5 Cards and Imposter. Friends join a live room with a 6-letter code, and **the server is the referee**: every move is checked by one rules engine running in a **Cloudflare Durable Object per room**, the same engine that powers practice games against bots. Includes accounts with Google sign-in, **voice chat over WebRTC**, pause and rematch, rankings and an installable PWA, all on Cloudflare's **free plan**.",
    link: 'https://playroom.vibezone-games.workers.dev',
    facts: [
      { value: '5', label: 'games, with friends or against bots' },
      { value: '6', label: 'letters to join a live room' },
      { value: 'Free', label: 'plan on Cloudflare runs all of it' },
    ],
    links: [
      { label: 'Play it', href: 'https://playroom.vibezone-games.workers.dev' },
      { label: 'Code', href: 'https://github.com/Abishek9342/Playroom' },
    ],
  },
];

export const skillGroups: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL'] },
  {
    label: 'AI & LLMs',
    items: ['Anthropic Claude', 'LangChain', 'AWS Bedrock', 'Google Vertex AI', 'RAG', 'LLM Agents', 'Ollama', 'PyTorch', 'TensorFlow', 'Whisper', 'Hugging Face'],
  },
  {
    label: 'Backend & APIs',
    items: ['FastAPI', 'Pydantic', 'SQLAlchemy', 'MCP', 'REST', 'JWT', 'Microsoft Graph', 'SAP OData'],
  },
  { label: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'] },
  { label: 'Databases', items: ['PostgreSQL', 'Supabase', 'DynamoDB', 'ChromaDB'] },
  { label: 'Cloud & DevOps', items: ['GCP', 'AWS Lambda', 'Cloudflare Workers', 'Docker', 'nginx', 'Linux', 'GitHub Actions', 'Git'] },
  { label: 'Testing', items: ['Pytest', 'Locust'] },
];

// Everything published, grouped by where it lives. The page shows one rounded download total per platform
// (owner's choice: no counts on individual items); stats-worker/ keeps the totals fresh.
export type PublishedItem = { title: string; kind: string; detail: string; link: string };
export type Platform = {
  id: 'huggingface' | 'kaggle' | 'pypi';
  name: string;
  url: string;
  countLabel: string;
  items: PublishedItem[];
};

export const paper = {
  name: 'YOLO-ASCA',
  title: 'A Rule-Based Framework for Identifying Safety Risks in Construction Management',
  venue: 'WiSPNET 2025, SSN College of Engineering, Chennai',
  link: 'https://ieeexplore.ieee.org/document/11005349/',
};

const HF = 'https://huggingface.co/';
const KAGGLE_DATASET = 'https://www.kaggle.com/datasets/abishek9324/';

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
        link: HF + 'abishek-aiml/ada-translate-ta-en-200m',
      },
      {
        title: 'ADA-Translate, English to Tamil',
        kind: 'Model',
        detail: 'Paalam release. The other direction, same package.',
        link: HF + 'abishek-aiml/ada-translate-en-ta-200m',
      },
      {
        title: 'ADA-STT Tamil v1.0',
        kind: 'Model',
        detail: 'Tamil and English speech-to-text that runs on a laptop CPU.',
        link: HF + 'abishek-aiml/ada-stt-tamil-244m',
      },
      {
        title: 'ADA-STT Tamil v0.1',
        kind: 'Model',
        detail: 'Tamil only. 78 MB and about 3 times faster.',
        link: HF + 'abishek-aiml/ada-stt-tamil-74m',
      },
      {
        title: 'ADA Tamil ASR Benchmark',
        kind: 'Dataset',
        detail: '5,696 clips to test any Tamil speech model the same way.',
        link: HF + 'datasets/abishek-aiml/ada-tamil-asr-bench',
      },
      {
        title: 'ADA Translation Benchmark',
        kind: 'Dataset',
        detail: 'Every test sentence and output from six translation models.',
        link: HF + 'datasets/abishek-aiml/ada-tamil-translate-bench',
      },
      {
        title: 'ADA Translation Training Set',
        kind: 'Dataset',
        detail: '233,844 cleaned Tamil and English sentence pairs.',
        link: HF + 'datasets/abishek-aiml/ada-tamil-translate-train',
      },
    ],
  },
  {
    id: 'kaggle',
    name: 'Kaggle',
    url: profile.kaggle,
    countLabel: 'dataset downloads, all time',
    items: [
      {
        title: 'Agent Failure Atlas 2026',
        kind: 'Dataset',
        detail: '2,202 AI-agent runs labelled with 30 kinds of failure.',
        link: KAGGLE_DATASET + 'agent-failure-atlas-2026',
      },
      {
        title: 'Fuzzy Invoice Reconciliation',
        kind: 'Dataset',
        detail: 'Its solver recovers 94.4% of true matching pairs.',
        link: KAGGLE_DATASET + 'fuzzy-invoice-reconciliation',
      },
      {
        title: 'Student Performance & Placement Prediction',
        kind: 'Dataset',
        detail: '1,500 students, with CGPA and placement to predict.',
        link: KAGGLE_DATASET + 'student-performance-placement-prediction-ml',
      },
      {
        title: 'Vendor Subset-Sum Matching',
        kind: 'Dataset',
        detail: 'Payments matched to groups of invoices at 99.2% precision.',
        link: KAGGLE_DATASET + 'vendor-subset-sum-matching',
      },
      {
        title: 'ADA Tamil ASR Benchmark',
        kind: 'Dataset',
        detail: 'The same speech benchmark, for Kaggle notebooks.',
        link: KAGGLE_DATASET + 'ada-tamil-asr-benchmark',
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
    items: [
      {
        title: 'ada-speech',
        kind: 'Package',
        detail: 'Runs the ADA speech models in Python.',
        link: 'https://pypi.org/project/ada-speech',
      },
      {
        title: 'ada-translate',
        kind: 'Package',
        detail: 'Tamil and English translation in Python, no PyTorch needed.',
        link: 'https://pypi.org/project/ada-translate',
      },
      {
        title: 'truscanner',
        kind: 'Package',
        detail: 'Finds personal data left in code, fully offline.',
        link: 'https://pypi.org/project/truscanner',
      },
    ],
  },
];
