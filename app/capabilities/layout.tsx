import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Capabilities & Methods",
  description:
    "Elastic Tree's research capabilities: market research, analytics, sensory science, Table Share® syndicated intelligence, and published impact studies.",
  openGraph: {
    title: "Capabilities | Elastic Tree",
    description:
      "Custom marketing research — from brand health and analytics to sensory tests, Table Share®, and social studies.",
  },
};

export default function CapabilitiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
