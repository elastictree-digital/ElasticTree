import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  BarChart3, FlaskConical, Database, TrendingUp, Search, HeartPulse,
  Zap, Target, BarChart2, ArrowRight,
} from "lucide-react";

const pillars = [
  {
    id: "market-research",
    icon: Search,
    label: "Market Research",
    color: "#a78bfa",
    tagline: "Full-spectrum behavioural understanding",
    summary:
      "End-to-end primary research across B2C and B2B sectors — from quick dipstick polls to large-scale multi-market studies, delivered with analytical depth.",
    methods: [
      "Usage & Attitude (U&A) studies",
      "Brand health tracking — awareness, consideration, preference, loyalty",
      "Concept & product testing (monadic, sequential, comparative)",
      "Customer Experience (CX) and NPS programmes",
      "Shopper and path-to-purchase research",
      "Qualitative: FGDs, in-depth interviews, ethnography",
    ],
    usedFor: ["Brand strategy", "New category entry", "CX improvement", "Campaign effectiveness"],
  },
  {
    id: "analytics",
    icon: BarChart3,
    label: "Analytics",
    color: "#e8a820",
    tagline: "Transform complexity into clarity",
    summary:
      "Advanced quantitative analytics that uncover the 'why' behind human choices, enabling data-driven product and communication decisions.",
    methods: [
      "MaxDiff (Best-Worst Scaling) for feature & claim prioritisation",
      "Conjoint & TURF analysis for product configuration",
      "Segmentation & cluster analysis — psychographic & behavioural",
      "Regression-based driver analysis for KPI improvement",
      "Key driver analysis (KDA) for brand equity and CX",
    ],
    usedFor: ["Product development", "Portfolio optimisation", "Ad claim testing", "Pricing research"],
  },
  {
    id: "sensory",
    icon: FlaskConical,
    label: "Sensory Science",
    color: "#2dd4bf",
    tagline: "Science of taste, texture, and perception",
    summary:
      "Trained sensory panels and consumer taste tests for food, beverage, and personal care — measuring how people actually experience products.",
    methods: [
      "Trained sensory panels for product development",
      "Central location tests (CLT) with real consumers",
      "In-home sequential and comparative taste tests",
      "Blind product evaluation for recipe and flavour decisions",
    ],
    usedFor: ["Recipe reformulation", "Product launch", "NPD screening", "Taste & texture testing"],
  },
  {
    id: "syndicated",
    icon: Database,
    label: "Syndicated Research",
    color: "#38bdf8",
    tagline: "Ready intelligence, shared cost",
    summary:
      "Table Share® — Elastic Tree's proprietary food-service panel tracking dish-level eating behaviour across urban India.",
    methods: [
      "Table Share® — India's dedicated out-of-home food-service panel (16 cities)",
      "Dish-level consumption by occasion, effort, and frequency",
      "City and channel readouts for food-service brands",
      "Interactive dashboard and analysis support",
    ],
    usedFor: ["Occasion mapping", "Menu & category decisions", "City prioritisation", "Food-service growth"],
  },
  {
    id: "impact",
    icon: TrendingUp,
    label: "Impact Research",
    color: "#14b8a6",
    tagline: "Social questions, public evidence",
    summary:
      "Published social and public-issue studies — including Her Perspective and Women in Indian Media — that put women's voices and representation on the record.",
    methods: [
      "Large-scale social surveys across Indian cities",
      "Media content analysis of gender representation",
      "Public-issue research for policymakers and brands",
      "Open findings and infographics for wider use",
    ],
    usedFor: ["Women's safety", "Gender in media", "Public discourse", "Social insight"],
  },
  {
    id: "ethos-pulse",
    icon: HeartPulse,
    label: "Ethos Pulse™",
    color: "#f472b6",
    tagline: "People insight, inside the organisation",
    summary:
      "Employee engagement and HR studies — loyalty dashboards, cohort views, and manager scorecards for leadership teams.",
    methods: [
      "Full engagement studies — Loyalty Index, drivers, and manager effectiveness",
      "Short pulse cycles that stay comparable with the full study",
      "Exit research on why people leave and whether they would return",
      "HR studies across onboarding, eNPS, wellbeing, and inclusion",
    ],
    usedFor: ["Employee loyalty", "Manager scorecards", "Culture tracking", "Exit insight"],
  },
];

const methodDeliverables = [
  {
    title: "AI-Augmented Analytics",
    color: "#0ea5e9",
    items: [
      "Automated response-quality and fraud flags",
      "Open-ended text coded into actionable themes",
      "Driver maps linking attributes to brand outcomes",
      "Cleaned datasets ready for analyst interpretation",
    ],
  },
  {
    title: "Predictive Modelling",
    color: "#2dd4bf",
    items: [
      "Feature and claim priority rankings (MaxDiff)",
      "Conjoint utility scores and simulation scenarios",
      "Regression-based driver and impact estimates",
      "Decision-ready scorecards for product teams",
    ],
  },
  {
    title: "NLP & Text Mining",
    color: "#7c3aed",
    items: [
      "Multi-language verbatim clustering and theming",
      "Sentiment classification at response and theme level",
      "Auto-coded categories with analyst QC overlay",
      "Quote banks tagged for reporting and storytelling",
    ],
  },
];

const useCases = [
  "Packaging design evaluation & shelf standout testing",
  "In-store planogram and POSM optimisation",
  "Print and digital advertising pre-testing",
  "Website UX and landing page effectiveness",
  "Logo and brand identity review",
  "Menu board and food-service display testing",
  "Concept and claim prioritisation before launch",
  "Large-scale open-ended coding across Indian languages",
];

const aiPillars = [
  {
    icon: Zap,
    title: "AI-Augmented Analytics",
    subtitle: "Faster Insights at Scale",
    stats: [{ label: "Speed", val: "5×" }, { label: "Data Points", val: "100k+" }, { label: "Modules", val: "12+" }],
    color: "#0ea5e9",
    desc: "Machine-learning models accelerate response quality validation, open-ended text categorisation, and driver analysis — enabling our analysts to focus on interpretation rather than data cleaning.",
  },
  {
    icon: Target,
    title: "Predictive Modelling",
    subtitle: "Decision-Ready Forecasts",
    stats: [{ label: "Accuracy", val: "High" }, { label: "Models", val: "MaxDiff" }, { label: "Output", val: "Scores" }],
    color: "#2dd4bf",
    desc: "Advanced MaxDiff, conjoint analysis, and regression-based driver models translate real human preference data into ranked, simulation-ready product or communication decisions.",
  },
  {
    icon: BarChart2,
    title: "NLP & Text Mining",
    subtitle: "Open-Ended at Scale",
    stats: [{ label: "Languages", val: "6+" }, { label: "Auto-code", val: "Yes" }, { label: "Sentiment", val: "Yes" }],
    color: "#7c3aed",
    desc: "NLP-powered verbatim coding, sentiment classification, and theme clustering across Tamil, Hindi, English, and other Indian languages — ensuring no qualitative nuance is lost in large-scale quant surveys.",
  },
];

const stickyNav = [
  ...pillars.map((p) => ({ id: p.id, label: p.label })),
  { id: "advanced-methods", label: "Advanced Methods" },
];

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title={<>Six Pillars. <span className="text-gradient-amber">One Team.</span></>}
        subtitle="Custom marketing research — from brand health and sensory tests to Table Share®, impact studies, and Ethos Pulse™ people insight."
      />

      <div className="sticky top-16 z-40 border-b border-white/[0.06] bg-[rgba(10,31,74,0.94)] backdrop-blur-xl">
        <div className="page-content overflow-x-auto">
          <div className="flex gap-1 py-3 whitespace-nowrap">
            {stickyNav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-4 py-1.5 rounded-full text-caption normal-case tracking-normal font-medium transition-all text-slate-300 hover:text-white border border-white/[0.06]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="page-content section-py">
        <div className="section-stack">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <section key={pillar.id} id={pillar.id} className="scroll-mt-28 section-stack-sm">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">
                  <div className="lg:col-span-2 section-stack-sm">
                    <div className="flex items-center gap-3">
                      <Icon size={20} style={{ color: pillar.color }} aria-hidden />
                      <h2 className="text-subtitle !mb-0">{pillar.label}</h2>
                    </div>
                    <p className="text-caption normal-case" style={{ color: pillar.color }}>
                      {pillar.tagline}
                    </p>
                    <p className="text-body-md copy-measure">{pillar.summary}</p>
                    <div className="flex flex-wrap gap-2">
                      {pillar.usedFor.map((tag) => (
                        <span
                          key={tag}
                          className="text-caption normal-case tracking-normal px-2.5 py-1 rounded-full border border-white/[0.06]"
                          style={{ color: pillar.color }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-3 section-stack-sm">
                    <p className="text-caption">Methods & Approaches</p>
                    <ul className="list-spaced list-bullet">
                      {pillar.methods.map((method) => (
                        <li key={method} className="text-body-sm">
                          {method}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <section id="advanced-methods" className="scroll-mt-28 section-py section-flow flow-tint-purple border-t border-white/[0.06]">
        <div className="page-content section-stack">
          <SectionHeader
            label="Advanced Methods"
            title="Tools That Support Clearer Research"
            subtitle="We adopt intelligent methods — text coding, predictive modelling, and advanced analytics — where they genuinely sharpen insight, not as a default for every project."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-14">
            {aiPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="section-stack-sm">
                  <div className="flex items-start gap-3.5">
                    <Icon size={20} style={{ color: pillar.color }} className="mt-0.5 flex-shrink-0" aria-hidden />
                    <div>
                      <h3 className="text-subtitle !mb-1">{pillar.title}</h3>
                      <p className="text-caption normal-case">{pillar.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-body-md copy-measure">{pillar.desc}</p>
                  <div className="ai-pillar-stats">
                    {pillar.stats.map((s) => (
                      <div key={s.label} className="ai-pillar-stat">
                        <p className="ai-pillar-stat__value" style={{ color: pillar.color }}>{s.val}</p>
                        <p className="ai-pillar-stat__label">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="section-stack pt-4">
            <SectionHeader
              label="Deliverables"
              title="What These Methods Deliver"
              subtitle="Concrete outputs across analytics, predictive models, and NLP — each built for decisions, not just charts."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
              {methodDeliverables.map((method) => (
                <div key={method.title} className="section-stack-sm">
                  <h3 className="text-title" style={{ color: method.color }}>
                    {method.title}
                  </h3>
                  <ul className="list-spaced list-bullet">
                    {method.items.map((item) => (
                      <li key={item} className="text-body-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="section-stack-sm pt-2">
              <SectionHeader
                title="Where Clients Apply Advanced Methods"
                titleSize="md"
              />
              <div className="content-grid-2 max-w-3xl gap-y-4">
                {useCases.map((uc) => (
                  <div key={uc} className="flex items-start gap-3 text-body-sm">
                    <span className="bullet-dot" aria-hidden />
                    {uc}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-py text-left border-t border-white/[0.06] section-flow flow-tint-teal">
        <div className="page-content max-w-xl section-stack-sm">
          <h2 className="font-display font-black text-display-md text-white leading-tight">
            Have a research challenge in mind?
          </h2>
          <p className="text-body-md copy-measure">
            Our team will propose the right methodology — qual, quant, or a hybrid — tailored to your timeline and budget.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">
              Discuss Your Project <ArrowRight size={18} />
            </Link>
            <Link href="/capabilities#advanced-methods" className="btn-secondary">
              Explore Advanced Methods
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
