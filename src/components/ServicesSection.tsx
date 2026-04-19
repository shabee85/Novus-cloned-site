import Link from "next/link";
import { ArrowRightIcon, ServerIcon, ShieldIcon, DatabaseIcon, NetworkIcon, CloudIcon, MicrosoftIcon, CheckIcon } from "./icons";

const services = [
  {
    title: "Managed IT Services",
    description:
      "Comprehensive managed IT services including infrastructure management, 24/7 monitoring, helpdesk support, and proactive maintenance to keep your systems running smoothly.",
    bullets: [
      "24/7/365 Remote Monitoring & Alerting",
      "Unlimited Help Desk Support",
      "Vendor Management",
    ],
    href: "/services/managed-it-services",
    Icon: ServerIcon,
    iconBg: "bg-[#e8f8fe]",
    iconColor: "text-[#00AAE9]",
  },
  {
    title: "SaaS Security & Compliance Readiness",
    description:
      "Prepare your SaaS platform for security and compliance requirements with expert guidance on SOC 2, ISO 27001, and industry-specific standards.",
    bullets: [
      "Cloud Architecture Hardening",
      "IAM Implementation & RBAC",
      "Logging & SIEM Integration",
    ],
    href: "/services/saas-security-compliance-readiness",
    Icon: ShieldIcon,
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
  },
  {
    title: "Enterprise Hosting",
    description:
      "Secure, compliant, and fully managed cloud hosting for mission-critical workloads.",
    bullets: [
      "Private-by-Design Architecture",
      "15-Minute Response SLA",
      "RTO: 2 Hours | RPO: 15 Minutes",
    ],
    href: "/services/enterprise-hosting",
    Icon: DatabaseIcon,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    title: "Infrastructure Operations",
    description:
      "Robust operations management ensuring reliability and performance.",
    bullets: [
      "24x7 Infrastructure Monitoring",
      "Network Operations Center (NOC)",
      "Server & Network Management",
    ],
    href: "/services/infrastructure-operations",
    Icon: NetworkIcon,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    title: "Cloud Services",
    description:
      "End-to-end cloud solutions including migration, infrastructure management, cost optimization, and multi-cloud strategy to accelerate your digital transformation.",
    bullets: [
      "Cloud Migration Strategy & Execution",
      "Hybrid Cloud Architecture",
      "Cloud Cost Optimization (FinOps)",
    ],
    href: "/services/cloud-services",
    Icon: CloudIcon,
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
  },
  {
    title: "Microsoft 365 & Modern Workplace",
    description:
      "Expert management and security for your Microsoft 365 environment.",
    bullets: [
      "Microsoft 365 Tenant Administration",
      "Intune Endpoint Management (MDM/MAM)",
      "Exchange Online & Email Security",
    ],
    href: "/services/microsoft-365-modern-workplace",
    Icon: MicrosoftIcon,
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Dot pattern background */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(#e5e7eb 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="text-sm font-semibold text-[#00AAE9] uppercase tracking-widest">
            Our Capabilities
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-slate-900">
            Enterprise-Grade{" "}
            <span className="text-[#00AAE9]">IT Solutions</span>
          </h2>
          <p className="mt-4 text-slate-500 text-lg">
            Explore our comprehensive suite of services designed to secure, optimize,
            and scale your business infrastructure with precision.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="p-7 flex-1">
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl ${service.iconBg} flex items-center justify-center mb-5`}
                >
                  <service.Icon className={`w-6 h-6 ${service.iconColor}`} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckIcon className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Learn More */}
              <div className="px-7 pb-6">
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00AAE9] hover:text-[#0080b8] group-hover:gap-2.5 transition-all"
                >
                  Learn More
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-slate-200 hover:border-[#a3e5fb] text-slate-700 hover:text-[#00AAE9] font-semibold rounded-xl transition-all duration-200"
          >
            View All Services
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
