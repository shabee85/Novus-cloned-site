import Link from "next/link";
import { CheckIcon, ArrowRightIcon } from "./icons";

const reasons = [
  "Identify governance gaps before they become audit findings",
  "Evaluate AI and cloud risk visibility",
  "Assess alignment with compliance frameworks",
  "Gain clarity on your current maturity level",
];

export function MaturityAssessmentSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <span className="text-xs font-bold text-[#00AAE9] uppercase tracking-widest">
                Maturity Assessment
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-slate-900 mb-5">
                Is Your IT & AI Governance{" "}
                <span className="text-[#00AAE9]">Structured or Reactive?</span>
              </h2>
              <p className="text-slate-500 leading-relaxed mb-8">
                As organizations scale cloud and AI adoption, governance maturity often
                lags behind innovation. Our 3-minute diagnostic helps leaders identify
                security and compliance gaps before they escalate into operational risks.
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 bg-[#00AAE9] hover:bg-[#0092ca] text-white font-semibold rounded-xl transition-colors shadow-md mb-4"
              >
                Start the Governance Diagnostic
                <ArrowRightIcon className="w-4 h-4" />
              </Link>

              <p className="text-xs text-slate-400">
                Designed for decision-makers evaluating secure cloud and AI adoption.
              </p>
            </div>

            {/* Right */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-5">
                Why Take the Diagnostic?
              </h3>
              <ul className="space-y-4">
                {reasons.map((reason) => (
                  <li key={reason} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#ceeefb] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckIcon className="w-3 h-3 text-[#00AAE9]" />
                    </div>
                    <span className="text-slate-600 text-sm">{reason}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 p-4 bg-[#e8f8fe] rounded-xl border border-[#ceeefb]">
                <span className="text-xs font-bold text-[#0080b8]">Immediate Results: </span>
                <span className="text-xs text-slate-600">
                  Receive a maturity score and structured recommendations tailored to your
                  organization&apos;s current risk posture.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
