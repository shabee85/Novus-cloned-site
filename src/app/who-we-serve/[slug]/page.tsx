import { InnerPageLayout } from "@/components/InnerPageLayout";
import { ComplianceCTASection } from "@/components/ComplianceCTASection";
import { CheckIcon, ArrowRightIcon } from "@/components/icons";
import Link from "next/link";

const industryData: Record<
  string,
  { title: string; description: string; challenges: string[]; services: string[] }
> = {
  "life-sciences": {
    title: "Life Sciences & Pharmacovigilance",
    description:
      "Specialized IT infrastructure for clinical trials, pharmacovigilance, and regulated data management. We understand GxP, 21 CFR Part 11, and EU Annex 11 requirements.",
    challenges: [
      "FDA 21 CFR Part 11 compliance for electronic records",
      "Secure handling of clinical trial and patient data",
      "EU Annex 11 and GxP validation requirements",
      "Audit trail integrity and data integrity controls",
      "Scaling infrastructure for global clinical operations",
    ],
    services: [
      "GxP-Compliant IT Setup & Operations",
      "Validated Cloud Infrastructure",
      "Electronic Records & Signatures (ERES)",
      "Data Integrity Controls",
      "Disaster Recovery Planning",
    ],
  },
  "saas-technology": {
    title: "SaaS & Technology Companies",
    description:
      "Scalable cloud infrastructure and security solutions for growing tech companies. We help SaaS businesses achieve compliance certifications and build enterprise-ready security programs.",
    challenges: [
      "SOC 2 Type II certification for enterprise sales",
      "Scaling infrastructure to support rapid growth",
      "Multi-tenant security architecture",
      "DevSecOps integration and CI/CD security",
      "Vendor security management",
    ],
    services: [
      "SaaS Security & Compliance Readiness",
      "Cloud Services & Migration",
      "DevSecOps & CI/CD Security",
      "Identity & Access Management",
      "Penetration Testing Coordination",
    ],
  },
  "financial-services": {
    title: "Financial Services",
    description:
      "Compliance-focused IT operations for banking, fintech, and financial institutions. We specialize in PCI DSS, SOX, and financial regulatory requirements.",
    challenges: [
      "PCI DSS compliance for payment processing",
      "SOX IT controls and audit readiness",
      "High availability for transactional systems",
      "Data residency and sovereignty requirements",
      "Third-party vendor risk management",
    ],
    services: [
      "Compliance & Risk Management",
      "Infrastructure Operations",
      "Cybersecurity Services",
      "Incident Response Planning",
      "Security Awareness Training",
    ],
  },
  healthcare: {
    title: "Healthcare & Regulated Data",
    description:
      "HIPAA-compliant infrastructure for healthcare providers and medical organizations. We ensure the confidentiality, integrity, and availability of protected health information.",
    challenges: [
      "HIPAA Security Rule compliance",
      "Protected Health Information (PHI) safeguards",
      "Healthcare interoperability and HL7/FHIR",
      "Medical device security and integration",
      "Breach notification readiness",
    ],
    services: [
      "HIPAA-Compliant Infrastructure",
      "Data Protection Services",
      "Identity & Access Management",
      "Security Risk Assessments",
      "Business Associate Agreement (BAA) Management",
    ],
  },
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(industryData).map((slug) => ({ slug }));
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = industryData[slug];

  if (!industry) {
    return (
      <InnerPageLayout
        title="Industry Not Found"
        breadcrumbs={[{ label: "Industries", href: "/who-we-serve" }, { label: "Not Found" }]}
      >
        <div className="py-24 text-center">
          <p className="text-slate-500 mb-6">This industry page is not available.</p>
          <Link href="/who-we-serve" className="text-[#00AAE9] hover:underline font-semibold">
            View all industries
          </Link>
        </div>
      </InnerPageLayout>
    );
  }

  return (
    <InnerPageLayout
      title={industry.title}
      subtitle={industry.description}
      breadcrumbs={[
        { label: "Industries", href: "/who-we-serve" },
        { label: industry.title },
      ]}
    >
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Key Challenges We Solve</h2>
              <ul className="space-y-3">
                {industry.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#ceeefb] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckIcon className="w-3 h-3 text-[#00AAE9]" />
                    </div>
                    <span className="text-slate-700">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 h-fit">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Relevant Services</h2>
              <ul className="space-y-3 mb-8">
                {industry.services.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckIcon className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-slate-700">{s}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full py-4 bg-[#00AAE9] hover:bg-[#0092ca] text-white font-semibold rounded-xl transition-colors"
              >
                Talk to a Specialist
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <ComplianceCTASection />
    </InnerPageLayout>
  );
}
