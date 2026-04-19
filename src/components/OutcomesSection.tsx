"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./icons";

const outcomes = [
  {
    title: "Cloud Services & Migration",
    description:
      "Migrate to the cloud in 90 days, reduce infrastructure costs by 30%, and achieve 99.99% availability.",
    href: "/services/cloud-services",
  },
  {
    title: "Infrastructure Operations",
    description:
      "Guarantee 99.99% uptime with 24/7 monitoring, 15-minute response times, and proactive incident prevention.",
    href: "/services/infrastructure-operations",
  },
  {
    title: "Cybersecurity & Compliance",
    description:
      "Achieve ISO 27001/SOC 2 readiness in 6 months and reduce security incidents by 85%.",
    href: "/services/cybersecurity",
  },
  {
    title: "Microsoft 365 & Devices",
    description:
      "Deploy M365 to 500+ users in 60 days with 95% adoption and automated endpoint security.",
    href: "/services/microsoft-365-modern-workplace",
  },
  {
    title: "GxP & Regulated IT Systems",
    description:
      "Deploy FDA 21 CFR Part 11 compliant systems in 120 days with zero validation findings.",
    href: "/gxp-compliant-it-setup-operations",
  },
];

export function OutcomesSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Outcome-Driven IT Solutions
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            We don&apos;t just manage IT; we deliver measurable business results through secure,
            scalable technology.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tab buttons */}
          <div className="space-y-2">
            {outcomes.map((item, i) => (
              <button
                key={item.title}
                onClick={() => setActive(i)}
                className={`w-full text-left px-6 py-4 rounded-xl transition-all duration-200 border ${
                  active === i
                    ? "bg-[#00AAE9] text-white border-[#00AAE9] shadow-md"
                    : "bg-white text-slate-700 border-slate-200 hover:border-[#c8f0fb] hover:bg-slate-50"
                }`}
              >
                <span className="font-semibold text-sm">{item.title}</span>
              </button>
            ))}
          </div>

          {/* Active panel */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                {outcomes[active].title}
              </h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {outcomes[active].description}
              </p>
            </div>
            <Link
              href={outcomes[active].href}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#00AAE9] hover:text-[#0080b8] transition-colors"
            >
              See Business Benefits
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
