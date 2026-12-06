import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import TeamGrid from "@/components/team/TeamGrid";
import { teamMembers, offices, companyIntro } from "@/lib/team";

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Meet The Team"
        title={
          <>
            Researchers you work with <span className="text-gradient-amber">directly</span>
          </>
        }
        subtitle={companyIntro.lead}
      />

      <section className="page-content section-py">
        <TeamGrid members={teamMembers} columns={4} />
      </section>

      <section className="page-content section-py-compact border-t border-white/[0.06]">
        <p className="eyebrow-text mb-3 w-fit">Our Offices</p>
        <h2 className="font-display font-black text-display-md text-white mb-8">Chennai</h2>
        <div className="content-grid-2 max-w-3xl">
          {offices.map((office) => (
            <div key={office.city} className="flex gap-3">
              <MapPin size={18} className="text-[var(--amber)] mt-1 flex-shrink-0 opacity-80" aria-hidden />
              <div>
                <p className="text-title mb-1">{office.city}</p>
                <p className="text-body-sm">{office.address}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-content section-py-compact border-t border-white/[0.06]">
        <div className="max-w-xl section-stack-sm">
          <h2 className="font-display font-black text-display-md text-white leading-tight">
            Work with this team
          </h2>
          <p className="text-body-md">{companyIntro.body}</p>
          <Link href="/contact" className="btn-primary text-sm w-fit">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
