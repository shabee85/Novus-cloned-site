import Link from "next/link";
import { ArrowRightIcon } from "./icons";

export function ConsultationPromptSection() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Not Sure Where to Start?
          </h2>
          <p className="text-slate-500 text-lg mb-8">
            Many of our clients begin by simply discussing their current infrastructure,
            cloud goals, or compliance challenges. Whether you&apos;re planning a full
            migration or need a specific security audit, we can help clarify your path
            forward.
          </p>
          <Link href="/contact">
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-[#00AAE9] hover:bg-[#0092ca] text-white font-semibold rounded-xl transition-colors shadow-md">
              Talk to an Infrastructure Expert
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
