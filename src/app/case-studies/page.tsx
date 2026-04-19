import { InnerPageLayout } from "@/components/InnerPageLayout";
import { ComplianceCTASection } from "@/components/ComplianceCTASection";
import { ArrowRightIcon } from "@/components/icons";
import Link from "next/link";

export const metadata = {
  title: "Case Studies | Novus Technologies",
  description:
    "See how Novus Technologies has helped SaaS companies, enterprises, and regulated industries achieve compliance, reduce costs, and scale securely.",
};

const caseStudies = [
  {
    industry: "SaaS & Technology",
    title: "How a Growing SaaS Company Achieved SOC 2 Type II in 5 Months",
    challenge: "A Series B SaaS startup needed SOC 2 Type II certification to close enterprise deals but had no security program in place.",
    outcome: "Achieved full SOC 2 Type II certification in 5 months with zero findings. Closed 3 enterprise contracts worth $2.4M within 90 days.",
    metrics: ["5 months to SOC 2", "$2.4M in new ARR", "0 audit findings"],
    tag: "Compliance",
  },
  {
    industry: "Life Sciences",
    title: "GxP-Compliant Cloud Migration for a Clinical Data Management Platform",
    challenge: "A pharmacovigilance software company needed to migrate their FDA 21 CFR Part 11 regulated platform to the cloud without disrupting operations.",
    outcome: "Completed compliant cloud migration in 90 days with zero downtime. Infrastructure costs reduced by 35%.",
    metrics: ["90-day migration", "35% cost reduction", "Zero downtime"],
    tag: "Cloud Migration",
  },
  {
    industry: "Financial Services",
    title: "99.99% Uptime for a Fintech Payment Processing Platform",
    challenge: "A fintech company processing $500M+ annually was experiencing infrastructure reliability issues and needed enterprise-grade operations.",
    outcome: "Achieved 99.99% uptime over 18 months, reduced incident response time from 4 hours to 12 minutes.",
    metrics: ["99.99% uptime", "12-min response", "18 months sustained"],
    tag: "Infrastructure",
  },
  {
    industry: "Healthcare",
    title: "HIPAA-Compliant Infrastructure Overhaul for a Telehealth Provider",
    challenge: "A rapidly growing telehealth platform needed to scale infrastructure while maintaining HIPAA compliance across a distributed workforce.",
    outcome: "Deployed HIPAA-compliant infrastructure for 200+ providers, achieved ISO 27001 certification, reduced security incidents by 80%.",
    metrics: ["200+ providers onboarded", "ISO 27001 certified", "80% fewer incidents"],
    tag: "Security",
  },
];

const tagColors: Record<string, string> = {
  Compliance: "bg-[#ceeefb] text-[#0080b8]",
  "Cloud Migration": "bg-sky-100 text-sky-700",
  Infrastructure: "bg-orange-100 text-orange-700",
  Security: "bg-red-100 text-red-700",
};

export default function CaseStudiesPage() {
  return (
    <InnerPageLayout
      title="Case Studies"
      subtitle="Real results for real businesses. See how we've helped companies like yours secure, scale, and succeed."
      breadcrumbs={[{ label: "Case Studies" }]}
    >
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {caseStudies.map((cs) => (
              <div
                key={cs.title}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#c8f0fb] hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="p-8 flex-1">
                  <div className="flex items-center gap-3 mb-5">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${tagColors[cs.tag] ?? "bg-slate-100 text-slate-600"}`}>
                      {cs.tag}
                    </span>
                    <span className="text-xs text-slate-400">{cs.industry}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{cs.title}</h3>
                  <div className="space-y-3 mb-6">
                    <div>
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Challenge</span>
                      <p className="text-slate-600 text-sm mt-1">{cs.challenge}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Outcome</span>
                      <p className="text-slate-600 text-sm mt-1">{cs.outcome}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {cs.metrics.map((m) => (
                      <span key={m} className="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="px-8 pb-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00AAE9] hover:text-[#0080b8] transition-colors"
                  >
                    Get similar results
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ComplianceCTASection />
    </InnerPageLayout>
  );
}
