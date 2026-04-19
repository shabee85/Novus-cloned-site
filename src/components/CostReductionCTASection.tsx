import Link from "next/link";
import { ArrowRightIcon } from "./icons";

export function CostReductionCTASection() {
  return (
    <section className="py-20 bg-[#263365] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,204,0.12),transparent_70%)]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Reduce IT Costs & Complexity?
          </h2>
          <p className="text-slate-300 text-lg mb-10">
            Our IT experts can identify immediate opportunities to lower your
            infrastructure spend by 30-40% while improving security.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#00AAE9] hover:bg-[#0092ca] text-white font-semibold rounded-xl transition-colors shadow-lg"
          >
            Identify IT Cost Savings
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
