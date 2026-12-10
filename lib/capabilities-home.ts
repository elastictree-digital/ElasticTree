import {
  Database,
  HeartPulse,
  Layers,
  LineChart,
  MessageCircle,
  ScanEye,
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
  // AI Gaze home card hidden for now
];
