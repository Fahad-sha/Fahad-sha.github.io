import { dashpilot } from "../projects/dashpilot-ai-agent.js";
import { earningsCallRag } from "../projects/earnings-call-rag.js";
import { avJepaMini } from "../projects/av-jepa-mini.js";
import { coreArchitecturesLab } from "../projects/core-architectures-lab.js";
import { gptFromScratch } from "../projects/gpt-from-scratch.js";
import { backpropZeroToHero } from "../projects/backpropagation-zero-to-hero.js";

export const projects = [
  dashpilot,
  earningsCallRag,
  avJepaMini,
  coreArchitecturesLab,
  gptFromScratch,
  backpropZeroToHero
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
