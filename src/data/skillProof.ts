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
  'Machine learning': [ADA, TRANSLATE],
  NLP: [TRANSLATE, ADA],
  Whisper: [ADA],
  CTranslate2: [ADA, TRANSLATE],
  Playwright: [BOT],
  Alembic: [FIN],
  'OAuth 2.0': [FIN],
  EventBridge: [MCP],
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
  AWS: [MCP, LAW, SCAN],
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
  'Machine learning': ['ml', 'deep learning', 'neural networks'],
  NLP: ['natural language processing', 'language models'],
  'AWS Bedrock': ['bedrock'],
  'Google Vertex AI': ['vertex', 'vertex ai'],
  RAG: ['retrieval augmented generation', 'retrieval-augmented generation', 'retrieval augmented', 'retrieval pipeline', 'retrieval pipelines', 'semantic search'],
  'LLM Agents': ['llm', 'llms', 'large language model', 'large language models', 'generative ai', 'genai', 'gen ai', 'agentic', 'ai agent', 'ai agents', 'multi-agent', 'autonomous agents', 'prompt engineering', 'prompt design'],
  ChromaDB: ['chroma', 'vector database', 'vector databases', 'vector db', 'vector store', 'vector stores', 'vector search'],
  'Hugging Face': ['huggingface', 'transformers'],
  'Function calling': ['tool calling', 'tool use', 'function-calling'],
  'Fine-tuning': ['fine tuning', 'finetuning', 'fine-tune', 'fine tune', 'model training'],
  'Speech to text': ['speech-to-text', 'speech recognition', 'speech model', 'speech models', 'speech ai', 'asr', 'stt'],
  Translation: ['machine translation', 'translation model', 'translation models', 'neural translation', 'nmt'],
  'Computer vision': ['object detection', 'image recognition', 'yolo'],
  OCR: ['document extraction', 'tesseract'],
  'Real-time apps': ['real-time', 'realtime', 'real time', 'websocket', 'websockets', 'webrtc'],
  REST: ['restful', 'rest api', 'rest apis', 'api design', 'apis'],
  MCP: ['model context protocol'],
  React: ['react.js', 'reactjs'],
  'Tailwind CSS': ['tailwind'],
  PostgreSQL: ['postgres'],
  GCP: ['google cloud'],
  'AWS Lambda': ['lambda functions', 'serverless'],
  AWS: ['amazon web services'],
  'Cloudflare Workers': ['cloudflare', 'durable objects'],
  'OAuth 2.0': ['oauth', 'oauth2', 'openid connect', 'sso'],
  'Vector embeddings': ['embeddings', 'embedding models'],
  'React Query': ['tanstack query'],
  Playwright: ['browser automation'],
  CTranslate2: ['quantization', 'quantisation', 'model compression', 'int8'],
  'SAP OData': ['sap', 'odata'],
  Docker: ['containers'],
  'GitHub Actions': ['ci/cd'],
  Pytest: ['unit tests', 'unit testing', 'automated tests', 'automated testing'],
  Locust: ['load testing'],
};

// Common asks that are not on the list. Said plainly, so the matches can be trusted.
const NOT_LISTED = [
  'Kubernetes', 'EKS', 'ECS', 'Terraform', 'Ansible', 'Helm', 'Jenkins', 'GitLab', 'ArgoCD', 'Prometheus', 'Grafana', 'Datadog', 'Splunk', 'New Relic', 'OpenTelemetry',
  'Azure', 'Azure DevOps', 'SageMaker', 'BigQuery', 'Redshift', 'Dataflow', 'Dataproc', 'S3', 'EC2', 'SQS', 'SNS', 'Step Functions', 'Heroku', 'Vercel', 'Firebase',
  'Java', 'C++', 'C#', '.NET', 'Golang', 'Rust', 'Scala', 'Ruby', 'Ruby on Rails', 'PHP', 'Laravel', 'Perl', 'MATLAB', 'Swift', 'Kotlin', 'Dart', 'Flutter', 'React Native', 'Android', 'iOS',
  'Angular', 'Vue', 'Svelte', 'Next.js', 'Nuxt', 'Redux', 'jQuery', 'Bootstrap', 'Material UI', 'Storybook', 'Webpack', 'Three.js', 'D3.js', 'Figma',
  'Node.js', 'Express', 'NestJS', 'Django', 'Flask', 'Celery', 'Spring Boot', 'Hibernate', 'GraphQL', 'gRPC', 'Microservices', 'RabbitMQ', 'Kafka', 'Kinesis',
  'MySQL', 'Oracle', 'SQL Server', 'MongoDB', 'Redis', 'Cassandra', 'Neo4j', 'Elasticsearch', 'OpenSearch', 'ClickHouse', 'DuckDB', 'Prisma',
  'Spark', 'PySpark', 'Hadoop', 'Hive', 'Airflow', 'dbt', 'Databricks', 'Snowflake', 'Delta Lake', 'Power BI', 'Tableau', 'Looker',
  'NumPy', 'SciPy', 'scikit-learn', 'XGBoost', 'LightGBM', 'Keras', 'JAX', 'OpenCV', 'spaCy', 'NLTK', 'Reinforcement learning', 'Recommender systems', 'Time series', 'Statistics', 'A/B testing',
  'MLOps', 'MLflow', 'Kubeflow', 'Weights & Biases', 'DVC', 'Ray', 'ONNX', 'vLLM', 'CUDA', 'TensorRT', 'Triton', 'DeepSpeed', 'FSDP', 'Distributed training', 'LoRA', 'QLoRA', 'PEFT', 'RLHF', 'DPO',
  'OpenAI', 'Azure OpenAI', 'Gemini', 'Llama', 'Mistral', 'Cohere', 'LlamaIndex', 'LangGraph', 'LangSmith', 'CrewAI', 'AutoGen', 'DSPy', 'Haystack', 'Semantic Kernel', 'Guardrails',
  'Pinecone', 'Weaviate', 'Qdrant', 'Milvus', 'FAISS', 'pgvector', 'Knowledge graphs', 'Stable Diffusion', 'Diffusion models',
  'Selenium', 'Cypress', 'Jest', 'Salesforce', 'ServiceNow', 'ABAP', 'SAP HANA', 'Tally', 'UiPath', 'Power Automate', 'n8n', 'Zapier', 'Solidity', 'Unity', 'Streamlit',
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// These are also ordinary English words ("the rest of the team", "react to incidents"), so only the capitalised name counts.
const EXACT = new Set(['REST', 'React', 'Rust', 'Spark', 'Helm', 'Ruby', 'Flask', 'Angular', 'Whisper', 'Git', 'Express', 'Oracle', 'Swift', 'Ray', 'Unity', 'Dart', 'Triton', 'Hive', 'Haystack', 'Bootstrap', 'Cypress', 'Prisma', 'Guardrails', 'Llama', 'Gemini', 'Mistral', 'Cohere', 'Tally', 'Jest', 'Android', 'Statistics', 'S3', 'Perl', 'Celery', 'Looker']);
const OTHER_MEANINGS = new Set(['Translation']); // "translation of designs into code": only the fuller phrases count
// Most words are not in the post at all: a plain search rules them out before the slow pattern is made.
const says = (text: string, words: string[], low = text.toLowerCase()) =>
  words.some((w) => low.includes(w.toLowerCase()) && new RegExp(`(?<![\\p{L}\\p{N}+#.])${escape(w)}(?![\\p{L}\\p{N}+#])`, EXACT.has(w) ? 'u' : 'iu').test(text));

const ALL = [...new Set(skillGroups.flatMap((g) => g.items))];

/** The skills a job post asks for: which are on the list, and which are not. */
export function matchJob(post: string) {
  // "in Go or Java" is the language; "go live" and "Go-to-market" are not.
  const text = post.slice(0, 20000).replace(/(?<=\b(?:in|with|or|and|using|know)\s|[,/(]\s?)Go\b(?![-\s](?:to|live|beyond)\b)/g, 'Golang');
  // Names inside longer names are not asks of their own: "React Native" is not React, "AWS Lambda" is one skill and not two.
  const whole = text.replace(/react native/gi, '').replace(/aws(?= (lambda|bedrock|sagemaker)\b)/gi, '');
  return {
    found: ALL.filter((s) => says(s === 'AWS' || s === 'React' ? whole : text, [...(OTHER_MEANINGS.has(s) ? [] : [s]), ...(ALIASES[s] ?? [])])),
    missing: NOT_LISTED.filter((s) => says(text, [s])),
  };
}

/** Projects that show these skills, the one covering most first. */
export function projectsFor(skills: string[]) {
  const by = new Map<string, string[]>();
  for (const s of skills) for (const p of proof[s] ?? []) by.set(p, [...(by.get(p) ?? []), s]);
  return [...by].map(([title, used]) => ({ title, used })).sort((a, b) => b.used.length - a.used.length);
}
