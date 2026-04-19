import Link from "next/link";
import { ArrowRightIcon } from "./icons";

const steps = [
  {
    number: "1",
    title: "Assess",
    description:
      "We evaluate infrastructure, AI integrations, identity controls, and compliance posture to identify risk exposure and governance gaps.",
  },
  {
    number: "2",
    title: "Architect",
    description:
      "We design secure-by-design cloud and AI architectures aligned with ISO, NIST, and regulatory frameworks.",
  },
  {
    number: "3",
    title: "Harden",
    description:
      "We implement configuration baselines, access controls, and security hardening measures to reduce attack surface.",
  },
  {
    number: "4",
    title: "Monitor",
    description:
      "We integrate logging, SIEM visibility, AI activity monitoring, and structured reporting across environments.",
  },
  {
    number: "5",
    title: "Govern",
    description:
      "We formalize policies, oversight mechanisms, vendor controls, and board-level reporting to ensure long-term maturity.",
  },
];

export function GovernanceFrameworkSection() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,102,204,0.05),transparent_60%)]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            The Novus Security Governance Framework™
          </h2>
          <p className="text-slate-500 text-lg">
            Security is not a project — it is a continuous governance lifecycle. Our
            structured framework ensures every cloud, cybersecurity, and AI initiative is
            secure, compliant, and audit-ready from day one.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-[#ceeefb]" style={{ left: "5%", right: "5%" }} />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
              {steps.map((step, i) => (
                <div key={step.title} className="relative flex flex-col items-center text-center">
                  {/* Number circle */}
                  <div className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-xl font-extrabold mb-5 shadow-md ${
                    i < 2 ? "bg-[#00AAE9] text-white" : i === 2 ? "bg-[#0092ca] text-white" : "bg-[#263365] text-white"
                  }`}>
                    {step.number}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 text-center">
            <p className="text-slate-500 text-sm mb-6 italic">
              This framework ensures innovation never outpaces governance.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#00AAE9] hover:bg-[#0092ca] text-white font-semibold rounded-xl transition-colors shadow-md"
            >
              Explore the Framework
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
