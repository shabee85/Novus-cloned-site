"use client";

import { useState } from "react";
import { ChevronDownIcon } from "./icons";

const faqs = [
  {
    question: "What is Managed IT Services?",
    answer:
      "Managed IT Services involves outsourcing the responsibility for maintaining, monitoring, and managing your IT infrastructure to a third-party provider. This includes 24/7 monitoring, helpdesk support, proactive maintenance, security management, and vendor coordination—allowing your team to focus on core business objectives.",
  },
  {
    question: "How quickly can you implement your services?",
    answer:
      "Our onboarding process is designed for speed without compromising quality. For most clients, we can begin remote monitoring and helpdesk support within 48-72 hours. Full infrastructure integration typically takes 2-4 weeks. Cloud migrations are planned for 90-day deployment cycles.",
  },
  {
    question: "What does your security audit cover?",
    answer:
      "Our security audit covers infrastructure vulnerability assessment, identity and access management review, network security analysis, compliance gap assessment (ISO 27001, SOC 2, HIPAA), cloud configuration review, and a prioritized remediation roadmap with executive reporting.",
  },
  {
    question: "Do you offer 24/7 support?",
    answer:
      "Yes. We provide 24/7/365 monitoring and support with a 15-minute response SLA for critical incidents. Our Network Operations Center (NOC) and Security Operations Center (SOC) operate continuously to ensure your systems remain secure and available.",
  },
  {
    question: "How is pricing determined?",
    answer:
      "Pricing is based on the scope of services, number of users/devices, complexity of your infrastructure, and required compliance frameworks. We offer transparent per-user or per-device monthly pricing with no hidden fees. Contact us for a customized quote.",
  },
  {
    question: "Will you work with our existing internal IT team?",
    answer:
      "Absolutely. We frequently work alongside internal IT teams as an extension of your team. We handle tier-1/2 support, monitoring, and compliance—freeing your team to focus on strategic projects. We adapt to your existing processes and tools.",
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-lg">
            Common questions about our managed services and processes.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={faq.question}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDownIcon
                  className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
