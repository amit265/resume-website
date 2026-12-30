import { FOUNDATIONS_TOPICS } from "./foundations";
import { RETRIEVAL_PROTOCOLS_TOPICS } from "./retrieval-protocols";
import { AGENTS_SCALING_TOPICS } from "./agents-scaling";

export const AI_ENGINEERING_SOURCE = {
  author: "Neo Kim (@systemdesignone)",
  url: "https://x.com/systemdesignone/status/2137904717132890192",
  postedDate: "Dec 29, 2026",
  title: "15 AI Engineering Concepts Every Software Engineer Should Study",
};

export const AI_ENGINEERING_PHASES = [
  { key: "all", label: "All 15 Topics" },
  { key: "foundations", label: "1. Foundations" },
  { key: "retrieval", label: "2. RAG & Protocols" },
  { key: "agents", label: "3. Agents & Patterns" },
  { key: "scaling", label: "4. Production Scaling" },
];

export const AI_ENGINEERING_TOPICS = [
  ...FOUNDATIONS_TOPICS,
  ...RETRIEVAL_PROTOCOLS_TOPICS,
  ...AGENTS_SCALING_TOPICS,
];
