import { experience, funProjects, ownProjects, type OwnProject, type WorkProject } from './content.ts';

// The page behind each project (/projects/<slug>). Every figure comes from the resume, the public model cards or the
// project's own code. Do not add a number here that is not in one of those.
export type Story = {
  slug: string;
  problem: string;
  built: string[];
  results: { value: string; label: string }[];
  decision?: string; // the hardest call, only where the reason is on record (the model cards)
  flow: { step: string; note: string; check?: true }[]; // how it works, start to end; `check` marks what can stop it
};

const STORIES: Record<string, Story> = {
  'ADA: Tamil and English Speech Models': {
    slug: 'tamil-speech',
    decision:
      'One model or two. The first release was small and fast but weak at English, so it handed English to another model. The new one learned both languages together. It is about three times slower, so the small one stays available for anyone who needs speed.',
    problem:
      'The best-known open speech model still gets 11 to 14% of Tamil characters wrong, and it is six times bigger than this one. Most people do not have a GPU to run it on.',
    built: [
      'Fine-tuned Whisper small, 244M parameters, on **539 hours of public speech** in Tamil and English.',
      'Compressed it to **253 MB** so it runs on a normal laptop CPU with no internet.',
      'Tested it on Tamil speakers it never heard in training.',
      'Released the model on Hugging Face and the package on PyPI, under the MIT licence.',
    ],
    flow: [
      { step: 'Public speech', note: '539 hours, Tamil and English' },
      { step: 'Made harder', note: 'Phone-line sound and noise added to part of it' },
      { step: 'Fine-tuned', note: 'Whisper small, 244M parameters' },
      { step: 'Compressed', note: '253 MB, for a laptop CPU' },
      { step: 'Tested', note: 'On speakers it never heard', check: true },
    ],
    results: [
      { value: '4 to 5%', label: 'of characters wrong for new speakers on two test sets, against 11 to 14% for Whisper large-v3' },
      { value: '2.5x', label: 'faster than real time on a laptop CPU' },
      { value: '253 MB', label: 'download, no GPU needed' },
    ],
  },
  'ADA-Translate Paalam: Tamil and English Translation': {
    slug: 'tamil-translation',
    decision:
      'Full fine-tuning scored higher on spoken-style text but lost a little on clean, formal text. I blended 60% of the new weights with 40% of the original, which keeps both. The rule for choosing the blend was written down before any result came in.',
    problem:
      'Translation models expect clean sentences. Speech-to-text gives them raw words, with no punctuation and numbers spelled out.',
    built: [
      "Fine-tuned two models from AI4Bharat's IndicTrans2, one for each direction, on **233,844 human-translated sentence pairs**.",
      'Wrote half of the training text the way speech-to-text writes it, so spoken input does not break them.',
      'Compressed each to about **220 MB**, behind one Python package that picks the direction by itself.',
      'Published every test sentence and every model output, so anyone can check the scores.',
    ],
    flow: [
      { step: 'Sentence pairs', note: '233,844, translated by people' },
      { step: 'Cleaned', note: 'Anything that is also in a test is removed', check: true },
      { step: 'Made to sound spoken', note: 'Half shown without punctuation, numbers as words' },
      { step: 'Fine-tuned', note: 'One model for each direction' },
      { step: 'Compressed and retested', note: 'About 220 MB, every test run again', check: true },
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
    flow: [
      { step: 'A player moves', note: 'On any phone or laptop' },
      { step: 'The room gets it', note: 'One Durable Object for each room' },
      { step: 'The rules check it', note: 'A move that breaks them is refused', check: true },
      { step: 'Everyone sees it', note: 'The same game on every screen' },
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
      'All of it: architecture, FastAPI backend, React frontend and production on Google Cloud.',
      '**13 finance areas** on about 245 API endpoints, with **about 1,000 automated tests**.',
      'Role-based access, JWT and Google sign-in, upload checks and rate limits.',
      'Statements and vendor notices go out through Microsoft 365 with certificate sign-in, in rate-limited batches.',
    ],
    flow: [
      { step: 'Data comes in', note: 'An upload, or live from SAP' },
      { step: 'Checked', note: 'Who is asking, and what the file is', check: true },
      { step: 'Matched', note: 'About 20 engines, one for each job' },
      { step: 'Totals compared', note: 'Every total against its source', check: true },
      { step: 'Sent out', note: 'Statements and notices by Microsoft 365' },
    ],
    results: [
      { value: 'About 20', label: 'reconciliation engines, used daily' },
      { value: '13', label: 'finance areas in one platform' },
      { value: 'About 1,000', label: 'automated tests' },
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
    flow: [
      { step: 'Two records', note: 'SAP purchases and GSTR-2B' },
      { step: 'Exact matches', note: 'Same bill, same amount' },
      { step: 'Near matches', note: 'Typed differently, or rounded' },
      { step: 'Totals compared', note: 'Every total against its source', check: true },
      { step: 'Notices drafted', note: 'To vendors whose bills are missing' },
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
    flow: [
      { step: 'A question', note: 'In plain words' },
      { step: 'Access checked', note: 'Only what that person may see', check: true },
      { step: 'Code calculates', note: 'The model never does the sums' },
      { step: 'AI explains', note: 'And a second model checks it', check: true },
      { step: 'You confirm', note: 'Only then does an action run', check: true },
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
      'It works **as the signed-in user**, so a task runs with that person’s access and not with a master key.',
      'Pulls ERP reports through an outbound-only relay and analyses files in a **Python sandbox with no network**.',
      'Anything that sends or changes data **stops on an approval card that shows the real action**.',
      'Outside text is fenced off against prompt injection, and a second model verifies longer jobs.',
    ],
    flow: [
      { step: 'A task', note: 'In plain words' },
      { step: 'Runs as you', note: 'With your access, not a master key', check: true },
      { step: 'Does the work', note: '54 tools and a sandbox with no network' },
      { step: 'Outside text fenced', note: 'A file cannot give it orders', check: true },
      { step: 'Asks you', note: 'The card shows the real action', check: true },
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
    flow: [
      { step: 'Sales asks Claude', note: 'In plain words' },
      { step: 'The server picks it up', note: 'MCP on AWS Lambda, 8 tools' },
      { step: 'Finds the people', note: 'Contact enrichment' },
      { step: 'Scores the company', note: '0 to 100, how well it fits' },
      { step: 'Reminds the team', note: 'On Slack, on schedule' },
    ],
    results: [
      { value: '8', label: 'tools given to Claude' },
      { value: '0 to 100', label: 'fit score for every lead' },
      { value: 'Scheduled', label: 'follow-up reminders, so nobody has to remember them' },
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
    flow: [
      { step: 'A legal question', note: 'In plain words' },
      { step: 'Sources found', note: 'The passages that answer it' },
      { step: 'Sources marked', note: 'Binding law or guidance only', check: true },
      { step: 'Answer streams in', note: 'First words in under a second' },
      { step: 'Every claim cited', note: 'So a lawyer can check it', check: true },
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
      '**Runs offline by default.** An optional AI pass, through Ollama on your machine or a hosted model such as AWS Bedrock, looks for what patterns miss.',
      'Open source and published on PyPI. The demo on this page uses the same patterns as the package.',
    ],
    flow: [
      { step: 'Your code', note: 'A folder on your machine' },
      { step: 'Scanned', note: '300+ patterns, no internet needed' },
      { step: 'AI pass, if you want it', note: 'Ollama on your machine, or a hosted model' },
      { step: 'Report', note: 'What was found, and on which line' },
    ],
    results: [
      { value: '300+', label: 'patterns of personal and financial data' },
      { value: 'Offline', label: 'by default, so your code stays on your machine' },
      { value: '3 formats', label: 'for the report: text, Markdown or JSON' },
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
    flow: [
      { step: 'A message', note: 'In any thread' },
      { step: 'Thread summarised', note: 'The first level of memory' },
      { step: 'Channel store', note: 'The second level, shared by every thread' },
      { step: 'Next message', note: 'Sends the summary, not the whole chat' },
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
