import {
  ClipboardList,
  Database,
  Eye,
  HeartPulse,
  Layers,
  LineChart,
  MessageCircle,
  Mic2,
  ScanEye,
  Table2,
  Users,
  type LucideIcon,
} from "lucide-react";

export type CapabilityOffering = {
  id: string;
  title: string;
  tag: string;
  desc: string;
  href: string;
  Icon: LucideIcon;
  accent: string;
};

export const capabilityOfferings: CapabilityOffering[] = [
  {
    id: "market-research",
    title: "Market Research",
    tag: "Core",
    desc: "U&A, brand health, concept tests, CX, shopper research, and qualitative — end-to-end primary research.",
    href: "/capabilities#market-research",
    Icon: MessageCircle,
    accent: "#38bdf8",
  },
  {
    id: "analytics",
    title: "Analytics",
    tag: "Quant",
    desc: "MaxDiff, conjoint, segmentation, and driver analysis — quantifying the why behind human choices.",
    href: "/capabilities#analytics",
    Icon: LineChart,
    accent: "#5eead4",
  },
  {
    id: "sensory",
    title: "Sensory Science",
    tag: "Taste & texture",
    desc: "Trained panels and consumer taste tests (CLT / in-home) for food, beverage, and personal care.",
    href: "/capabilities#sensory",
    Icon: ScanEye,
    accent: "#2dd4bf",
  },
  {
    id: "syndicated",
    title: "Table Share®",
    tag: "Syndicated",
    desc: "Continuous food-consumption tracking — 3,468 households, dish-by-dish, across 16 cities.",
    href: "/table-share",
    Icon: Database,
    accent: "#8b5cf6",
  },
  {
    id: "impact",
    title: "Impact Research",
    tag: "Social",
    desc: "Published social studies — Her Perspective and Women in Indian Media — on safety, gender, and public voice.",
    href: "/capabilities#impact",
    Icon: Layers,
    accent: "#fb923c",
  },
  {
    id: "ethos-pulse",
    title: "Ethos Pulse™",
    tag: "People",
    desc: "Employee engagement and HR studies — loyalty dashboards, cohorts, and manager scorecards.",
    href: "/Ethos-pulse",
    Icon: HeartPulse,
    accent: "#f472b6",
  },
  {
    id: "ai-gaze",
    title: "AI Gaze™",
    tag: "Attention",
    desc: "Predictive eye tracking for packs, shelves, and ads — heat maps and reports without hardware.",
    href: "/ai-gaze",
    Icon: Eye,
    accent: "#e8a820",
  },
  {
    id: "survey-studio",
    title: "Survey Studio™",
    tag: "Fieldwork",
    desc: "Draft, design, translate, and field native Elastic Tree surveys from one studio.",
    href: "/survey-studio",
    Icon: ClipboardList,
    accent: "#e8a820",
  },
  {
    id: "datawiz",
    title: "DataWiz",
    tag: "Crosstabs",
    desc: "Stub × banner tables, nested breaks, significance testing, and Excel packs.",
    href: "/data-wiz",
    Icon: Table2,
    accent: "#a78bfa",
  },
  {
    id: "tscribe",
    title: "TScribe™",
    tag: "Transcription",
    desc: "Research-grade transcripts for DIs and FGDs, with Moderator and Respondent roles.",
    href: "/t-scribe",
    Icon: Mic2,
    accent: "#2dd4bf",
  },
  {
    id: "qualview",
    title: "QualView™",
    tag: "Live qual",
    desc: "Live FGD and IDI rooms — moderator, respondents, observers, and the transcript in one place.",
    href: "/Qual-view",
    Icon: Users,
    accent: "#38bdf8",
  },
];
