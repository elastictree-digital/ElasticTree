import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Capabilities & Methods",
  description:
    "Elastic Tree's research capabilities: market research, analytics, sensory science, Table Share®, impact studies, and Ethos Pulse™ employee insight.",
  openGraph: {
    title: "Capabilities | Elastic Tree",
    description:
      "Custom marketing research — from brand health and analytics to Table Share®, impact studies, and Ethos Pulse™.",
  },
};

export default function CapabilitiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
