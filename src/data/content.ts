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
  links: { label: string; href: string; main?: boolean }[]; // main: the filled button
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
          "Built and own the company's finance automation platform: **13 finance areas** with **about 20 reconciliation engines used daily** by the finance team, on **~245 API endpoints** and **more than 800 automated tests**. Own the architecture, backend, frontend and production on Google Cloud, hardened with role-based access, JWT and Google sign-in, upload checks and rate limits. Statements and vendor notices go out through **Microsoft 365 (Graph API)** with certificate-based authentication and **rate-limited batch delivery**.",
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
      {
        title: 'CRM Call Summarization',
        tags: ['PyTorch', 'Whisper', 'CTranslate2', 'ONNX', 'Python'],
        summary:
          "Turns the CRM team's phone calls into **short summaries**. Speech to text writes the call down in **Tamil or English**, and a second model makes it readable.",
        description:
          'Built the pipeline that turns a recorded CRM call into text, and the text into a **short summary**, so the team can read what was said instead of listening to the call again. Speech to text handles **Tamil and English** on an ordinary CPU, with **no GPU needed**. A second step then adds punctuation, capitals and digits.',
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

// Every ADA model in the browser, nothing to install.
const TRY_ADA = { label: 'Try it live', href: 'https://huggingface.co/spaces/abishek-aiml/ada-playground', main: true };

export const ownProjects: OwnProject[] = [
  {
    title: 'ADA Speech-to-Speech: Speak Tamil, Hear English',
    kind: 'Open-source AI model',
    tags: ['PyTorch', 'CTranslate2', 'ONNX', 'Hugging Face', 'Python'],
    summary:
      'A voice interpreter between Tamil and English that runs offline on a laptop, with no GPU. It **translates better than SeamlessM4T v2 large in both directions**, at a third of its size.',
    description:
      "Built and released an **open-source voice interpreter** that joins six of my own models: speech to text, text fixer, two translators and two voices, 770M parameters in all. Speak into the microphone or give it a recording, and it answers sentence by sentence, **without the voice ever leaving the computer**. On the public FLEURS test its translations score **50.7 against 48.1** from Tamil and **52.4 against 50.9** from English (chrF++) next to Meta's SeamlessM4T v2 large, and both leads are statistically clear.",
    link: 'https://huggingface.co/collections/abishek-aiml/ada-speech-to-speech-6b3326d396294262d3c0ba76',
    // Public model card: 2.6 s from Tamil, 3.1 s from English, for recordings; the microphone adds 0.5 s.
    facts: [
      { value: '50.7', label: 'translation score from Tamil to English (SeamlessM4T v2 large: 48.1)' },
      { value: '52.4', label: 'translation score from English to Tamil (SeamlessM4T v2 large: 50.9)' },
      { value: '3 s', label: 'or so from the end of a sentence to the spoken answer, on a laptop CPU' },
    ],
    links: [
      TRY_ADA,
      { label: 'Hugging Face', href: 'https://huggingface.co/collections/abishek-aiml/ada-speech-to-speech-6b3326d396294262d3c0ba76' },
      { label: 'PyPI', href: 'https://pypi.org/project/ada-speech' },
    ],
  },
  {
    title: 'ADA: Tamil and English Speech Models',
    kind: 'Open-source AI model',
    tags: ['PyTorch', 'Whisper', 'CTranslate2', 'Hugging Face', 'Python'],
    summary:
      'A speech-to-text model for Tamil and English that runs on a normal laptop, with no GPU and no internet. On Tamil speakers it had never heard, it makes **less than half the errors of Whisper large-v3**, a model six times its size.',
    description:
      "Trained and released an **open-source speech-to-text model for Tamil and English** that runs on a normal laptop CPU, with no GPU and no internet. It is Whisper small (244M parameters) fine-tuned on **539 hours of public speech** and compressed to 253 MB. On Tamil speakers it never heard in training it gets **4 to 5% of characters wrong, against 11 to 14% for Whisper large-v3**, a model six times its size, and it transcribes **about 2.5 times faster than real time**. Published on Hugging Face and PyPI under the MIT licence.",
    link: 'https://huggingface.co/collections/abishek-aiml/ada-speech-to-text-6b2e0654e5e4258bf13d70b4',
    // Kathbath test, speakers not in training (public model card).
    facts: [
      { value: '4.67%', label: 'of characters wrong on unseen Tamil speakers (Whisper large-v3: 11.33%)' },
      { value: '2.5x', label: 'faster than real time on a laptop CPU' },
      { value: '539 h', label: 'of public speech used for training' },
    ],
    links: [
      TRY_ADA,
      { label: 'Hugging Face', href: 'https://huggingface.co/collections/abishek-aiml/ada-speech-to-text-6b2e0654e5e4258bf13d70b4' },
      { label: 'PyPI', href: 'https://pypi.org/project/ada-speech' },
    ],
  },
  {
    title: 'ADA Text Fixer: Readable Tamil and English',
    kind: 'Open-source AI model',
    tags: ['PyTorch', 'MuRIL', 'ONNX', 'Hugging Face', 'Python'],
    summary:
      'Turns the long unpunctuated line that speech-to-text gives into readable text: punctuation, capitals and digits. It **scores higher than the best open model I tested in each language**, at about a tenth of the size.',
    description:
      "Trained and released an **open-source model that makes speech-to-text output readable** in Tamil and English, on an ordinary CPU with no GPU. It is a small tagger built on Google's MuRIL, cut to 9 layers: for each word it picks the mark that follows and, in English, the capitals, so it **cannot add or drop a word**. Number words become digits by rules. A 20-word line takes about 0.02 seconds. On English news text alone it is level with the other model. The benchmark, with every test line and output, and **1.24 million training lines** are published with it.",
    link: 'https://huggingface.co/collections/abishek-aiml/ada-text-fixer-6b2dff6d974774185ca5c076',
    // Public model card: mean F1 of sentence ends, commas and question marks.
    facts: [
      { value: '86.4', label: 'punctuation score (F1) in Tamil, against 78.3 for the best open model I tested' },
      { value: '82.8', label: 'punctuation score (F1) in English, against 81.2' },
      { value: '107 MB', label: 'to download, and it runs offline' },
    ],
    links: [
      TRY_ADA,
      { label: 'Hugging Face', href: 'https://huggingface.co/collections/abishek-aiml/ada-text-fixer-6b2dff6d974774185ca5c076' },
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
      TRY_ADA,
      { label: 'Hugging Face', href: 'https://huggingface.co/collections/abishek-aiml/ada-translate-paalam-6b25066e630f7725a80e952c' },
      { label: 'PyPI', href: 'https://pypi.org/project/ada-translate' },
    ],
  },
  {
    title: 'ADA Text-to-Speech: Tamil and English Voices',
    kind: 'Open-source AI model',
    tags: ['PyTorch', 'VITS', 'ONNX', 'Hugging Face', 'Python'],
    summary:
      'Voices that read Tamil and English aloud on a laptop CPU. The tiny English one is a 21 MB file, and in every clarity test it was **clearer than Piper, a popular open voice three times its size**.',
    description:
      "Trained and released **two open-source voice models**. The 28M model speaks Tamil and English, reads English words inside a Tamil sentence, and runs about 6 times faster than real time. The 4.5M model is English only, needs just onnxruntime and numpy, and runs **about 150 times faster than real time**. Clarity was measured by letting two speech recognizers write down what each voice said. There the tiny voice showed **no clear difference to Kitten TTS, Pocket TTS and Supertonic 3**, which are 78 to 398 MB. Every test sentence and score is published.",
    link: 'https://huggingface.co/collections/abishek-aiml/ada-text-to-speech-6b3132bc310ffb9c756de771',
    facts: [
      { value: '21 MB', label: 'for the tiny English voice (Piper: 63 MB)' },
      { value: '150x', label: 'faster than real time on a laptop CPU, for the tiny voice' },
      { value: '28M', label: 'parameters in each voice of the Tamil and English model' },
    ],
    links: [
      TRY_ADA,
      { label: 'Tamil and English', href: 'https://huggingface.co/collections/abishek-aiml/ada-text-to-speech-6b3132bc310ffb9c756de771' },
      { label: 'Tiny English', href: 'https://huggingface.co/collections/abishek-aiml/ada-text-to-speech-tiny-6b3132bd39802059d43b9bf0' },
      { label: 'PyPI', href: 'https://pypi.org/project/ada-speech' },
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
  notCounted?: string; // a key in the counts that is not on this list, so its downloads must not be in the total
  items: PublishedItem[];
};

export const paper = {
  name: 'YOLO-ASCA',
  title: 'A Rule-Based Framework for Identifying Safety Risks in Construction Management',
  venue: 'WiSPNET 2025, SSN College of Engineering, Chennai',
  link: 'https://ieeexplore.ieee.org/document/11005349/',
};

// One line per launch: a Hugging Face collection holds the models and datasets of one launch, so the list stays short.
const COLLECTION = 'https://huggingface.co/collections/abishek-aiml/';
const KAGGLE_DATASET = 'https://www.kaggle.com/datasets/abishek9324/';

export const platforms: Platform[] = [
  {
    id: 'huggingface',
    name: 'Hugging Face',
    url: profile.huggingface,
    countLabel: 'downloads, all time',
    items: [
      {
        title: 'ADA Speech-to-Speech',
        kind: 'Collection',
        detail: 'Speak Tamil, hear English, and back. Six models in one.',
        link: COLLECTION + 'ada-speech-to-speech-6b3326d396294262d3c0ba76',
      },
      {
        title: 'ADA Text-to-Speech',
        kind: 'Collection',
        detail: 'Tamil and English voices. 1 model, 2 datasets.',
        link: COLLECTION + 'ada-text-to-speech-6b3132bc310ffb9c756de771',
      },
      {
        title: 'ADA Text-to-Speech Tiny',
        kind: 'Collection',
        detail: 'A 21 MB English voice. 1 model, 2 datasets.',
        link: COLLECTION + 'ada-text-to-speech-tiny-6b3132bd39802059d43b9bf0',
      },
      {
        title: 'ADA Text Fixer',
        kind: 'Collection',
        detail: 'Punctuation, capitals and digits. 1 model, 2 datasets.',
        link: COLLECTION + 'ada-text-fixer-6b2dff6d974774185ca5c076',
      },
      {
        title: 'ADA-Translate Paalam',
        kind: 'Collection',
        detail: 'Tamil and English, both ways. 2 models, 2 datasets.',
        link: COLLECTION + 'ada-translate-paalam-6b25066e630f7725a80e952c',
      },
      {
        title: 'ADA Speech-to-Text',
        kind: 'Collection',
        detail: 'Tamil and English speech. 2 models, 1 dataset.',
        link: COLLECTION + 'ada-speech-to-text-6b2e0654e5e4258bf13d70b4',
      },
      {
        title: 'huggingface.js',
        kind: 'Contribution',
        detail: 'Added the ada-speech library to their open-source code. Merged by Hugging Face.',
        link: 'https://github.com/huggingface/huggingface.js/pull/3132',
      },
    ],
  },
  {
    id: 'pypi',
    name: 'PyPI',
    url: 'https://pypi.org/project/ada-speech',
    countLabel: 'downloads, last 180 days',
    notCounted: 'package:truscanner', // shown under Experience only
    items: [
      {
        title: 'ADA Speech-to-Speech',
        kind: 'Package',
        detail: 'pip install "ada-speech[s2s]"',
        link: 'https://pypi.org/project/ada-speech',
      },
      {
        title: 'ADA Text-to-Speech',
        kind: 'Package',
        detail: 'pip install "ada-speech[tts]"',
        link: 'https://pypi.org/project/ada-speech',
      },
      {
        title: 'ADA Text Fixer',
        kind: 'Package',
        detail: 'pip install "ada-speech[fix]"',
        link: 'https://pypi.org/project/ada-speech',
      },
      {
        title: 'ADA-Translate Paalam',
        kind: 'Package',
        detail: 'pip install ada-translate',
        link: 'https://pypi.org/project/ada-translate',
      },
      {
        title: 'ADA Speech-to-Text',
        kind: 'Package',
        detail: 'pip install ada-speech',
        link: 'https://pypi.org/project/ada-speech',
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
        title: 'GGA Game Gym',
        kind: 'Dataset',
        detail: '11 browser games with scores, for testing AI agents.',
        link: KAGGLE_DATASET + 'gga-game-gym',
      },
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
    ],
  },
];
