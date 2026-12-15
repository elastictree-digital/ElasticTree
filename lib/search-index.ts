import { postSummaries } from "@/lib/postsIndex";
import { teamMembers } from "@/lib/team";

export type SearchHit = {
  href: string;
  title: string;
  subtitle: string;
  group: "Pages" | "Capabilities" | "Case Studies" | "Team";
};

export const searchIndex: SearchHit[] = [
  { href: "/", title: "Home", subtitle: "We Watch. We Ask. We Understand.", group: "Pages" },
  { href: "/capabilities", title: "Capabilities", subtitle: "Market research, analytics, sensory, Table Share®, impact", group: "Pages" },
  { href: "/table-share", title: "Table Share®", subtitle: "Food-service consumption panel across 16 cities", group: "Pages" },
  { href: "/studio", title: "Studio", subtitle: "Survey Studio, AI Gaze, TScribe, QualView, DataWiz, Ethos Pulse", group: "Pages" },
  { href: "/ai-gaze", title: "AI Gaze™", subtitle: "Predictive eye tracking for packs, shelves, and ads", group: "Pages" },
  { href: "/survey-studio", title: "Survey Studio™", subtitle: "Program and field native Elastic Tree surveys", group: "Pages" },
  { href: "/data-wiz", title: "DataWiz", subtitle: "Stub × banner crosstabs and Excel packs", group: "Pages" },
  { href: "/t-scribe", title: "TScribe™", subtitle: "Research transcription for DIs and FGDs", group: "Pages" },
  { href: "/Qual-view", title: "QualView™", subtitle: "Live FGD and IDI viewing rooms", group: "Pages" },
  { href: "/casestudies", title: "Case Studies", subtitle: "Published research and client work", group: "Pages" },
  { href: "/team", title: "Team", subtitle: "Researchers you work with directly", group: "Pages" },
  { href: "/contact", title: "Contact", subtitle: "Start a project or ask a question", group: "Pages" },
  { href: "/security", title: "Security & Data", subtitle: "Controls that ship today", group: "Pages" },
  {
    href: "/capabilities#market-research",
    title: "Market Research",
    subtitle: "U&A, brand health, concept tests, CX, shopper, qualitative",
    group: "Capabilities",
  },
  {
    href: "/capabilities#analytics",
    title: "Analytics",
    subtitle: "MaxDiff, conjoint, segmentation, driver analysis",
    group: "Capabilities",
  },
  {
    href: "/capabilities#sensory",
    title: "Sensory Science",
    subtitle: "Trained panels and consumer taste tests",
    group: "Capabilities",
  },
  {
    href: "/capabilities#syndicated",
    title: "Syndicated Research",
    subtitle: "Table Share® food-service panel",
    group: "Capabilities",
  },
  {
    href: "/capabilities#impact",
    title: "Impact Research",
    subtitle: "Her Perspective and Women in Indian Media",
    group: "Capabilities",
  },
  {
    href: "/Ethos-pulse",
    title: "Ethos Pulse™",
    subtitle: "Employee engagement and HR studies",
    group: "Capabilities",
  },
  ...postSummaries.map((post) => ({
    href: `/casestudies/${post.slug}`,
    title: post.title,
    subtitle: post.excerpt,
    group: "Case Studies" as const,
  })),
  ...teamMembers.map((member) => ({
    href: "/team",
    title: member.name,
    subtitle: member.role,
    group: "Team" as const,
  })),
];

export function searchSite(query: string, limit = 12): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return searchIndex.slice(0, 8);

  const scored = searchIndex
    .map((hit) => {
      const title = hit.title.toLowerCase();
      const subtitle = hit.subtitle.toLowerCase();
      let score = 0;
      if (title === q) score = 100;
      else if (title.startsWith(q)) score = 80;
      else if (title.includes(q)) score = 60;
      else if (subtitle.includes(q)) score = 30;
      else if (hit.group.toLowerCase().includes(q)) score = 10;
      return { hit, score };
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((row) => row.hit);
}
