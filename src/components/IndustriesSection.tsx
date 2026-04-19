import Link from "next/link";
import { ArrowRightIcon, FlaskIcon, CloudIcon, TrendingUpIcon, HeartPulseIcon } from "./icons";

const industries = [
  {
    title: "Life Sciences & Pharmacovigilance",
    description:
      "Specialized IT infrastructure for clinical trials, pharmacovigilance, and regulated data management.",
    href: "/who-we-serve/life-sciences",
    Icon: FlaskIcon,
    iconBg: "bg-[#00AAE9]",
  },
  {
    title: "SaaS & Technology Companies",
    description:
      "Scalable cloud infrastructure and security solutions for growing tech companies.",
    href: "/who-we-serve/saas-technology",
    Icon: CloudIcon,
    iconBg: "bg-indigo-600",
  },
  {
    title: "Financial Services",
    description:
      "Compliance-focused IT operations for banking, fintech, and financial institutions.",
    href: "/who-we-serve/financial-services",
    Icon: TrendingUpIcon,
    iconBg: "bg-[#85C5B3]",
  },
  {
    title: "Healthcare & Regulated Data",
    description:
      "HIPAA-compliant infrastructure for healthcare providers and medical organizations.",
    href: "/who-we-serve/healthcare",
    Icon: HeartPulseIcon,
    iconBg: "bg-rose-600",
  },
];

export function IndustriesSection() {
  return (
    <section className="py-20 bg-slate-50 relative z-10 -mt-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Industries We Serve
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry) => (
            <Link
              key={industry.title}
              href={industry.href}
              className="group block bg-white rounded-2xl p-7 border border-slate-200 hover:border-[#c8f0fb] shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl ${industry.iconBg} flex items-center justify-center mb-5`}
              >
                <industry.Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-[#00AAE9] transition-colors">
                {industry.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                {industry.description}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#00AAE9] group-hover:gap-2 transition-all">
                Learn More
                <ArrowRightIcon className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
