import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the Elastic Tree research team — Sunil George Mukkath, Ambika Chandrasekar, Ravikumar Narayanan, and Shilaja Balasubramanian.",
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
