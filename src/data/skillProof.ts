import { funProjects, ownProjects, skillGroups } from './content';

// Which project shows each skill. Checked on 2026-12-22 against each project's code, dependencies or public README.
// A skill with nothing to point at stays on the wall but gets no project link, so never guess one here.
const FIN = 'Finance Operations Platform';
const REC = 'Reconciliation and Compliance Engines';
const LLM = 'LLM Finance Assistant and Agents';
const BOT = 'End-to-End Work Automation Agent';
const MCP = 'Lead Management MCP Server';
const LAW = 'truAI: Legal RAG Platform';
const SCAN = 'truScanner (open source, PyPI)';
const WARP = 'WarpX: AI Collaborative Workspace';
const [ADA, TRANSLATE] = ownProjects.map((p) => p.title);
const PLAY = funProjects[0].title;

export const proof: Record<string, string[]> = {
  Python: [FIN, REC, BOT, MCP, SCAN, ADA],
  TypeScript: [FIN],
  JavaScript: [PLAY],
  SQL: [FIN, PLAY],
  'Anthropic Claude': [MCP],
  LangChain: [LAW],
  'AWS Bedrock': [SCAN],
  'Google Vertex AI': [LLM],
  RAG: [LAW],
  'LLM Agents': [BOT, LLM],
  Ollama: [SCAN],
  PyTorch: [ADA, TRANSLATE],
  Whisper: [ADA],
  'Hugging Face': [ADA, TRANSLATE],
  'Function calling': [LLM, BOT],
  'Fine-tuning': [ADA, TRANSLATE],
  'Speech to text': [ADA],
  Translation: [TRANSLATE],
  OCR: [REC],
  Pandas: [REC, BOT],
  'Real-time apps': [PLAY],
  FastAPI: [FIN, LLM, BOT, LAW, WARP],
  Pydantic: [FIN],
  SQLAlchemy: [FIN, BOT],
  MCP: [MCP],
  REST: [FIN],
  JWT: [FIN],
  'Microsoft Graph': [FIN],
  'SAP OData': [REC],
  React: [FIN, LAW, WARP, PLAY],
  Vite: [FIN, PLAY],
  'Tailwind CSS': [FIN],
  PostgreSQL: [FIN],
  Supabase: [WARP],
  DynamoDB: [MCP],
  GCP: [FIN],
  'AWS Lambda': [MCP, LAW],
  'Cloudflare Workers': [PLAY],
  nginx: [FIN],
  Linux: [FIN],
  Pytest: [FIN],
  Locust: [FIN],
};

// Other ways a job post says the same thing. The skill's own name always counts.
const ALIASES: Record<string, string[]> = {
  JavaScript: ['js', 'es6'],
  TypeScript: ['ts'],
  'Anthropic Claude': ['claude', 'anthropic'],
  'AWS Bedrock': ['bedrock'],
  'Google Vertex AI': ['vertex', 'vertex ai'],
  RAG: ['retrieval augmented generation', 'retrieval-augmented generation', 'retrieval'],
  'LLM Agents': ['agents', 'agentic', 'ai agents', 'multi-agent'],
  'Hugging Face': ['huggingface', 'transformers'],
  'Function calling': ['tool calling', 'tool use', 'function-calling'],
  'Fine-tuning': ['fine tuning', 'finetuning', 'fine-tune', 'fine tune', 'model training'],
  'Speech to text': ['speech-to-text', 'speech recognition', 'asr', 'stt', 'speech'],
  Translation: ['machine translation', 'nmt'],
  OCR: ['document extraction', 'tesseract'],
  'Real-time apps': ['real-time', 'realtime', 'real time', 'websocket', 'websockets', 'webrtc'],
  REST: ['restful', 'rest api', 'rest apis', 'apis'],
  MCP: ['model context protocol'],
  React: ['react.js', 'reactjs'],
  'Tailwind CSS': ['tailwind'],
  PostgreSQL: ['postgres'],
  GCP: ['google cloud'],
  'AWS Lambda': ['lambda', 'serverless'],
  'Cloudflare Workers': ['cloudflare'],
  'SAP OData': ['sap', 'odata'],
  Docker: ['containers'],
  'GitHub Actions': ['ci/cd'],
  Pytest: ['unit tests', 'automated tests', 'automated testing'],
  Locust: ['load testing'],
};

// Common asks that are not on the list. Said plainly, so the matches can be trusted.
const NOT_LISTED = [
  'Kubernetes', 'Terraform', 'Azure', 'Java', 'C++', 'C#', 'Golang', 'Rust', 'Scala', 'Angular', 'Vue', 'Next.js', 'Node.js',
  'Django', 'GraphQL', 'MongoDB', 'Redis', 'Kafka', 'Spark', 'Airflow', 'Databricks', 'Snowflake', 'MLflow', 'Kubeflow',
  'SageMaker', 'LlamaIndex', 'LangGraph', 'Pinecone', 'OpenAI', 'JAX', 'Power BI', 'Tableau', 'Flutter', 'React Native', 'Swift', 'Kotlin',
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const says = (text: string, words: string[]) =>
  words.some((w) => new RegExp(`(?<![\\p{L}\\p{N}+#])${escape(w)}(?![\\p{L}\\p{N}+#])`, 'iu').test(text));

const ALL = [...new Set(skillGroups.flatMap((g) => g.items))];

/** The skills a job post asks for: which are on the list, and which are not. */
export function matchJob(post: string) {
  const text = post.slice(0, 20000);
  return {
    found: ALL.filter((s) => says(text.replace(/react native/gi, ''), [s, ...(ALIASES[s] ?? [])])),
    missing: NOT_LISTED.filter((s) => says(text, [s])),
  };
}

/** Projects that show these skills, the one covering most first. */
export function projectsFor(skills: string[]) {
  const by = new Map<string, string[]>();
  for (const s of skills) for (const p of proof[s] ?? []) by.set(p, [...(by.get(p) ?? []), s]);
  return [...by].map(([title, used]) => ({ title, used })).sort((a, b) => b.used.length - a.used.length);
}
