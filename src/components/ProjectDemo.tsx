import type { ComponentType } from 'react';
import { AdaDemo } from './demos/AdaDemo';
import { PlayroomDemo } from './demos/PlayroomDemo';
import { TranslateDemo } from './demos/TranslateDemo';
import './demos/demos.css';
import { LeadsView, LegalView, MemoryView, ScannerView } from './work/Cobuild';
import { AgentView, AssistantView, PlatformView, ReconView } from './work/Pothys';
import './work/work.css';

const VIEWS: Record<string, ComponentType> = {
  'ADA: Tamil and English Speech Models': AdaDemo,
  'ADA-Translate Paalam: Tamil and English Translation': TranslateDemo,
  'Playroom: Multiplayer Games App': PlayroomDemo,
  'Finance Operations Platform': PlatformView,
  'Reconciliation and Compliance Engines': ReconView,
  'LLM Finance Assistant and Agents': AssistantView,
  'End-to-End Work Automation Agent': AgentView,
  'Lead Management MCP Server': LeadsView,
  'truAI: Legal RAG Platform': LegalView,
  'truScanner (open source, PyPI)': ScannerView,
  'WarpX: AI Collaborative Workspace': MemoryView,
};

/** The project, working. */
export function ProjectDemo({ title }: { title: string }) {
  const View = VIEWS[title];
  return View ? <View /> : null;
}
