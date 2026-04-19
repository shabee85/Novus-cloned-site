import { InnerPageLayout } from "@/components/InnerPageLayout";
import { ComplianceCTASection } from "@/components/ComplianceCTASection";
import { CheckIcon, ArrowRightIcon } from "@/components/icons";
import Link from "next/link";

const serviceData: Record<
  string,
  { title: string; description: string; bullets: string[]; outcomes: string[] }
> = {
  "managed-it-services": {
    title: "Managed IT Services",
    description:
      "Comprehensive managed IT services including infrastructure management, 24/7 monitoring, helpdesk support, and proactive maintenance to keep your systems running smoothly.",
    bullets: [
      "24/7/365 Remote Monitoring & Alerting",
      "Unlimited Help Desk Support",
      "Vendor Management",
      "Proactive Patch Management",
      "IT Asset Lifecycle Management",
      "Business Continuity Planning",
    ],
    outcomes: [
      "Reduce IT operational costs by 30-40%",
      "Achieve 99.99% uptime SLA",
      "15-minute incident response SLA",
      "Free internal IT team for strategic work",
    ],
  },
  "saas-security-compliance-readiness": {
    title: "SaaS Security & Compliance Readiness",
    description:
      "Prepare your SaaS platform for security and compliance requirements with expert guidance on SOC 2, ISO 27001, and industry-specific standards.",
    bullets: [
      "Cloud Architecture Hardening",
      "IAM Implementation & RBAC",
      "Logging & SIEM Integration",
      "SOC 2 Type II Readiness",
      "ISO 27001 Gap Assessment",
      "Penetration Testing Coordination",
    ],
    outcomes: [
      "Achieve SOC 2 or ISO 27001 in 6 months",
      "Reduce security incidents by 85%",
      "Pass customer security audits",
      "Unlock enterprise sales opportunities",
    ],
  },
  "enterprise-hosting": {
    title: "Enterprise Hosting",
    description:
      "Secure, compliant, and fully managed cloud hosting for mission-critical workloads.",
    bullets: [
      "Private-by-Design Architecture",
      "15-Minute Response SLA",
      "RTO: 2 Hours | RPO: 15 Minutes",
      "DDoS Protection & WAF",
      "Multi-region Redundancy",
      "Compliance-ready Infrastructure",
    ],
    outcomes: [
      "99.99% availability guarantee",
      "Sub-15 minute incident response",
      "Rapid disaster recovery",
      "Fully managed and monitored 24/7",
    ],
  },
  "infrastructure-operations": {
    title: "Infrastructure Operations",
    description:
      "Robust operations management ensuring reliability and performance.",
    bullets: [
      "24x7 Infrastructure Monitoring",
      "Network Operations Center (NOC)",
      "Server & Network Management",
      "Capacity Planning & Scaling",
      "Change Management",
      "Performance Optimization",
    ],
    outcomes: [
      "Proactive issue resolution before impact",
      "Consistent infrastructure performance",
      "Reduced mean time to resolution (MTTR)",
      "Documented runbooks and procedures",
    ],
  },
  "cloud-services": {
    title: "Cloud Services",
    description:
      "End-to-end cloud solutions including migration, infrastructure management, cost optimization, and multi-cloud strategy to accelerate your digital transformation.",
    bullets: [
      "Cloud Migration Strategy & Execution",
      "Hybrid Cloud Architecture",
      "Cloud Cost Optimization (FinOps)",
      "AWS & Azure Management",
      "Cloud Security Posture Management",
      "DevOps & CI/CD Pipeline Support",
    ],
    outcomes: [
      "Migrate to cloud in 90 days",
      "Reduce infrastructure costs by 30%",
      "99.99% cloud availability",
      "Optimized FinOps spend visibility",
    ],
  },
  "microsoft-365-modern-workplace": {
    title: "Microsoft 365 & Modern Workplace",
    description:
      "Expert management and security for your Microsoft 365 environment.",
    bullets: [
      "Microsoft 365 Tenant Administration",
      "Intune Endpoint Management (MDM/MAM)",
      "Exchange Online & Email Security",
      "Teams & SharePoint Administration",
      "Conditional Access & MFA",
      "Microsoft Defender Configuration",
    ],
    outcomes: [
      "Deploy M365 to 500+ users in 60 days",
      "95% user adoption rate",
      "Automated endpoint security",
      "Reduced IT support tickets by 40%",
    ],
  },
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(serviceData).map((slug) => ({ slug }));
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = serviceData[slug];

  if (!service) {
    return (
      <InnerPageLayout
        title="Service Not Found"
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Not Found" }]}
      >
        <div className="py-24 text-center">
          <p className="text-slate-500 mb-6">This service page is not available.</p>
          <Link href="/services" className="text-[#00AAE9] hover:underline font-semibold">
            View all services
          </Link>
        </div>
      </InnerPageLayout>
    );
  }

  return (
    <InnerPageLayout
      title={service.title}
      subtitle={service.description}
      breadcrumbs={[
        { label: "Services", href: "/services" },
        { label: service.title },
      ]}
    >
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* What's Included */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">What&apos;s Included</h2>
              <ul className="space-y-3">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#ceeefb] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckIcon className="w-3 h-3 text-[#00AAE9]" />
                    </div>
                    <span className="text-slate-700">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Outcomes */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 h-fit">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Business Outcomes</h2>
              <ul className="space-y-4">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckIcon className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-slate-700 font-medium">{outcome}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="mt-8 flex items-center justify-center gap-2 w-full py-4 bg-[#00AAE9] hover:bg-[#0092ca] text-white font-semibold rounded-xl transition-colors"
              >
                Get Started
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
