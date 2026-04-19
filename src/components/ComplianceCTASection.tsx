import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "./icons";

const badges = [
  "No obligation",
  "30-minute consultation",
  "Actionable roadmap",
];

export function ComplianceCTASection() {
  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-5">
            Ready to Achieve Compliance &{" "}
            <span className="text-[#00AAE9]">Eliminate Security Risks?</span>
          </h2>
          <p className="text-slate-500 text-lg mb-10">
            Let Novus Technologies help you build a secure, compliant, and scalable IT infrastructure.
            Get a custom roadmap to compliance in your first consultation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#00AAE9] hover:bg-[#0092ca] text-white font-semibold rounded-xl transition-colors shadow-md"
            >
              Reduce Security Risks Now
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-slate-200 hover:border-[#a3e5fb] text-slate-700 hover:text-[#00AAE9] font-semibold rounded-xl transition-all"
            >
              Book Your IT Strategy Call
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {badges.map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-sm text-slate-500">
                <CheckIcon className="w-4 h-4 text-green-500" />
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
