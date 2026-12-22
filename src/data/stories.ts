import { experience, funProjects, ownProjects, type OwnProject, type WorkProject } from './content.ts';

// The page behind each project (/projects/<slug>). Every figure comes from the resume, the public model cards or the
// project's own code. Do not add a number here that is not in one of those.
export type Story = {
  slug: string;
  problem: string;
  built: string[];
  results: { value: string; label: string }[];
};

const STORIES: Record<string, Story> = {
  'ADA: Tamil and English Speech Models': {
    slug: 'tamil-speech',
    problem:
      'The best-known open speech model still gets 11 to 14% of Tamil characters wrong, and it is six times bigger than this one. Most people do not have a GPU to run it on.',
    built: [
      'Fine-tuned Whisper small, 244M parameters, on **539 hours of public speech** in Tamil and English.',
      'Compressed it to **253 MB** so it runs on a normal laptop CPU with no internet.',
      'Tested it on Tamil speakers it never heard in training.',
      'Released the model on Hugging Face and the package on PyPI, under the MIT licence.',
    ],
    results: [
      { value: '4 to 5%', label: 'of characters wrong, against 11 to 14% for Whisper large-v3' },
      { value: '2.5x', label: 'faster than real time on a laptop CPU' },
      { value: '253 MB', label: 'download, no GPU needed' },
    ],
  },
  'ADA-Translate Paalam: Tamil and English Translation': {
    slug: 'tamil-translation',
    problem:
      'Translation models expect clean sentences. Speech-to-text gives them raw words, with no punctuation and numbers spelled out.',
    built: [
      "Fine-tuned two models from AI4Bharat's IndicTrans2, one for each direction, on **233,844 human-translated sentence pairs**.",
      'Wrote half of the training text the way speech-to-text writes it, so spoken input does not break them.',
      'Compressed each to about **220 MB**, behind one Python package that picks the direction by itself.',
      'Published every test sentence and every model output, so anyone can check the scores.',
    ],
    results: [
      { value: 'Every test', label: 'level with or better than NLLB-200, MADLAD-400 3B and SeamlessM4T v2 on chrF++' },
      { value: '200M', label: 'parameters each, up to 15 times smaller than those models' },
      { value: '220 MB', label: 'per direction, runs on a CPU' },
    ],
  },
  'Playroom: Multiplayer Games App': {
    slug: 'playroom',
    problem:
      'Friends in different places should be able to join one game from their phones, with nobody able to cheat by changing the page.',
    built: [
      'Five games: Word Chain, XO, Patches, 5 Cards and Imposter. Friends join a live room with a **6-letter code**.',
      '**The server is the referee.** One rules engine in a Cloudflare Durable Object per room checks every move.',
      'The same engine runs the practice games against bots, so the rules can never differ.',
      'Google sign-in, voice chat over WebRTC, pause, rematch, rankings and an installable app.',
    ],
    results: [
      { value: '5', label: 'games' },
      { value: 'Every move', label: 'checked by the server' },
      { value: '₹0', label: "hosting, on Cloudflare's free plan" },
    ],
  },
  'Finance Operations Platform': {
    slug: 'finance-platform',
    problem:
      'A retailer’s finance team has to make ledgers, banks, tax filings and vendors agree, day after day. That needs one place where the checks run and the results stay.',
    built: [
      'Own all of it: architecture, FastAPI backend, React frontend and production on Google Cloud.',
      '**13 finance areas** on about 245 API endpoints, with **about 1,000 automated tests**.',
      'Role-based access, JWT and Google sign-in, upload checks and rate limits.',
      'Statements and vendor notices go out through Microsoft 365 with certificate sign-in, in rate-limited batches.',
    ],
    results: [
      { value: 'About 20', label: 'reconciliation engines, used daily' },
      { value: '13', label: 'finance areas in one platform' },
      { value: '1,000', label: 'automated tests, roughly' },
    ],
  },
  'Reconciliation and Compliance Engines': {
    slug: 'reconciliation',
    problem:
      'A tax credit is only safe to claim if the supplier filed the same bill. The two records rarely look the same: numbers are typed differently, amounts are rounded, some bills are missing.',
    built: [
      'Matches SAP purchases against GSTR-2B in several passes, from exact to near matches.',
      'Drafts compliance notices to vendors from the live SAP vendor master.',
      'Matches inter-company ledgers, including many-to-many and same-sign entries, with an audited screen for manual matches.',
      'Reads bank statements and payment channels from **configuration, not new code for each format**, and checks every total against its source.',
    ],
    results: [
      { value: 'Minutes', label: 'to match SAP purchases against GSTR-2B' },
      { value: 'About 10', label: 'payment channels validated' },
      { value: 'Every total', label: 'checked against its source' },
    ],
  },
  'LLM Finance Assistant and Agents': {
    slug: 'finance-assistant',
    problem: 'People want to ask questions about their numbers in plain words. A language model cannot be trusted to do the sums.',
    built: [
      '**AI explains, code calculates.** Ordinary code produces every figure, the model only reads and explains it.',
      'Answers come from live reconciliation data through function calling, with the permissions of the person asking.',
      'It can prepare an action, but the action runs only after the user confirms it.',
      'A second model checks the first one’s findings against the source data, and an evaluation suite tests the assistant.',
    ],
    results: [
      { value: 'Zero', label: 'figures calculated by the model' },
      { value: '2 models', label: 'one finds, one checks' },
      { value: 'Always', label: 'asks before it acts' },
    ],
  },
  'End-to-End Work Automation Agent': {
    slug: 'work-agent',
    problem: 'Office work is full of small jobs: pull a report, clean it, send it, do it again tomorrow. Each one takes a person away from real work.',
    built: [
      'Staff describe a task in plain words and the agent carries it out, running finance modules as the signed-in user.',
      'Pulls ERP reports through an outbound-only relay and analyses files in a **Python sandbox with no network**.',
      'Anything that sends or changes data **stops on an approval card that shows the real action**.',
      'Outside text is fenced off against prompt injection, and a second model verifies longer jobs.',
    ],
    results: [
      { value: '54', label: 'tools the agent can use' },
      { value: '300+', label: 'automated tests' },
      { value: 'Always', label: 'stops for approval before it sends or changes anything' },
    ],
  },
  'Lead Management MCP Server': {
    slug: 'lead-mcp',
    problem: 'Sales outreach meant hopping between tools: add the company, find the right people, score it, remember to follow up.',
    built: [
      'A Model Context Protocol server on AWS Lambda, so sales can run the whole flow by talking to Claude.',
      'Tools for leads, CRM filters, contact enrichment and a 0 to 100 score for how well a company fits.',
      'A scheduled EventBridge worker that sends Slack reminders.',
    ],
    results: [
      { value: '8', label: 'tools given to Claude' },
      { value: '0 to 100', label: 'fit score for every lead' },
      { value: 'None', label: 'of the outreach steps left to do by hand' },
    ],
  },
  'truAI: Legal RAG Platform': {
    slug: 'legal-rag',
    problem: 'A legal answer without a source is useless, and binding law must never be mixed up with guidance.',
    built: [
      'Streams answers grounded in citations, and marks each source as binding law or guidance only.',
      'Built to comply with India’s data protection act (DPDPA).',
      'Includes a GitHub scanner for 300+ personal-data and cookie-compliance patterns.',
    ],
    results: [
      { value: '~40%', label: 'less manual legal review' },
      { value: 'Under 1 s', label: 'to the first words of an answer' },
      { value: '300+', label: 'compliance patterns scanned' },
    ],
  },
  'truScanner (open source, PyPI)': {
    slug: 'truscanner',
    problem: 'Personal data hides in code: a card number in a form, a date of birth in a log line. Sending that code to a cloud service to find it makes things worse.',
    built: [
      'A command-line tool that scans a codebase for personal and financial data, such as card numbers and API keys.',
      'Runs fully offline. For harder cases it falls back through AWS Bedrock, Ollama and local compressed models.',
      'Open source and published on PyPI. The demo on this page uses the same patterns as the package.',
    ],
    results: [
      { value: '300+', label: 'patterns of personal and financial data' },
      { value: 'Offline', label: 'your code stays on your machine' },
      { value: 'PyPI', label: 'install it with pip' },
    ],
  },
  'WarpX: AI Collaborative Workspace': {
    slug: 'team-memory',
    problem: 'An assistant that rereads the whole chat every time gets expensive. One that forgets is no use to a team.',
    built: [
      'Memory on two levels: each thread is summarised into a store shared by the whole channel.',
      'Summaries are cached, so the assistant sends far less text with each message.',
      'Long-term context stays available in every thread.',
    ],
    results: [
      { value: '~60%', label: 'lower token cost for each message' },
      { value: '2 levels', label: 'of memory, thread and channel' },
    ],
  },
};

export type StoryProject = WorkProject & { story: Story; from: string; own?: OwnProject };

export const allProjects: StoryProject[] = [
  ...ownProjects.map((p) => ({ ...p, story: STORIES[p.title], from: 'My own', own: p })),
  ...experience.flatMap((job) => job.projects.map((p) => ({ ...p, story: STORIES[p.title], from: job.company }))),
  ...funProjects.map((p) => ({ ...p, story: STORIES[p.title], from: 'For fun', own: p })),
];

const byTitle = new Map(allProjects.map((p) => [p.title, p]));

export function projectUrl(title: string) {
  return `/projects/${byTitle.get(title)?.story.slug ?? ''}`;
}
