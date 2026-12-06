import { tableShareFeatures } from "@/lib/table-share";

export type SpotlightStat =
  | { label: string; accent: string; val: string }
  | { label: string; accent: string; to: number; suffix?: string };

export type SpotlightService = {
  id: string;
  label: string;
  title: string;
  titleHtml?: boolean;
  subtitle: string;
  features: readonly string[];
  stats: readonly SpotlightStat[];
  accent: string;
  href: string;
  demo?: boolean;
};

export const spotlightServices: SpotlightService[] = [
  {
    id: "table-share",
    label: "Syndicated Platform",
    title: "Table Share®",
    titleHtml: true,
    subtitle:
      "Dish-level eating intelligence across urban India — mapped by occasion, effort, and frequency.",
    features: tableShareFeatures,
    stats: [
      { label: "Households", accent: "#2dd4bf", to: 3468 },
      { label: "Cities", accent: "#38bdf8", to: 16 },
      { label: "Dishes", accent: "#5eead4", to: 400, suffix: "+" },
      { label: "Recall", accent: "#e8a820", val: "1-day" },
    ],
    accent: "#8b5cf6",
    href: "/table-share",
    demo: true,
  },
  {
    id: "sensory",
    label: "Specialist Panels",
    title: "Sensory Science",
    subtitle:
      "Trained panels and consumer taste tests for food, beverage, and personal care — measuring how people actually experience products.",
    features: [
      "Trained sensory panels for product development",
      "Central location and in-home taste tests",
      "Blind product evaluation for recipe decisions",
      "NPD screening and reformulation support",
    ],
    stats: [
      { label: "Methods", accent: "#2dd4bf", val: "CLT" },
      { label: "Categories", accent: "#38bdf8", val: "F&B" },
      { label: "Panels", accent: "#5eead4", val: "Trained" },
      { label: "Testing", accent: "#e8a820", val: "In-home" },
    ],
    accent: "#2dd4bf",
    href: "/capabilities#sensory",
  },
  {
    id: "agile",
    label: "Rapid Research",
    title: "Agile Research",
    subtitle:
      "Online qual and quant with rigorous QC — behavioural readouts in days, not weeks, when timelines won't wait for traditional fieldwork.",
    features: [
      "Rapid concept and message screening",
      "Mobile-first surveys with real-time quality checks",
      "Online communities and bulletin-board qual",
      "Multi-language fieldwork across Indian markets",
    ],
    stats: [
      { label: "Turnaround", accent: "#38bdf8", val: "Days" },
      { label: "Modes", accent: "#2dd4bf", val: "Hybrid" },
      { label: "QC", accent: "#e8a820", val: "Strict" },
      { label: "Languages", accent: "#5eead4", val: "6+" },
    ],
    accent: "#38bdf8",
    href: "/capabilities#market-research",
  },
];
