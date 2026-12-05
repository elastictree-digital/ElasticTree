import { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ProductStudioLink from "@/components/studio/ProductStudioLink";
import { ETHOS_PULSE_STUDIO_URL } from "@/lib/ethos-pulse";
import { ArrowRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Ethos Pulse | Employee Satisfaction",
  description:
    "Ethos Pulse — Elastic Tree employee satisfaction surveys with loyalty dashboards, cohorts, and manager scorecards.",
  robots: { index: false, follow: false },
};

export default function EthosPulsePage() {
  return (
    <>
      <PageHero
        eyebrow="People Insights · Employee Satisfaction"
        title={
          <>
            Ethos Pulse<span className="text-gradient-amber">™</span>
          </>
        }
        subtitle="Run structured employee satisfaction studies with loyalty dashboards, cohort views, and manager scorecards — built for Elastic Tree clients."
        actions={
          <>
            <ProductStudioLink
              product="ethos-pulse"
              studioUrl={ETHOS_PULSE_STUDIO_URL}
              label="Launch Studio"
            />
            <Link href="/contact" className="btn-secondary">
              Contact <ArrowRight size={16} />
            </Link>
          </>
        }
      />

      <section className="section-py-compact border-t border-white/[0.06] section-flow flow-tint-teal">
        <div className="page-content max-w-xl section-stack-sm">
          <Sparkles size={28} className="text-[var(--amber)] opacity-80" aria-hidden />
          <h2 className="font-display font-black text-display-md text-white">
            Measure culture with the same rigor as your brand research.
          </h2>
          <p className="text-lead max-w-lg">
            Ethos Pulse turns employee feedback into dashboards your leadership team can act on.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <ProductStudioLink
              product="ethos-pulse"
              studioUrl={ETHOS_PULSE_STUDIO_URL}
              label="Launch Studio"
            />
            <a href="mailto:sunil@elastictree.com" className="btn-secondary">
              Contact Sales <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
