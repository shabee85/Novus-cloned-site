import { InnerPageLayout } from "@/components/InnerPageLayout";
import { ContactFormSection } from "@/components/ContactFormSection";
import { CheckIcon } from "@/components/icons";

export const metadata = {
  title: "Contact Us | Novus Technologies",
  description:
    "Schedule a free consultation with the Novus Technologies team to discuss your IT, security, and compliance needs.",
};

const benefits = [
  "No obligation — completely free",
  "30-minute focused consultation",
  "Actionable roadmap delivered",
  "Response within 1 business day",
];

export default function ContactPage() {
  return (
    <InnerPageLayout
      title="Let's Talk"
      subtitle="Schedule a free consultation with our IT and security experts."
      breadcrumbs={[{ label: "Contact" }]}
    >
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left sidebar */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">What to expect</h2>
                <ul className="space-y-3">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#ceeefb] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckIcon className="w-3 h-3 text-[#00AAE9]" />
                      </div>
                      <span className="text-slate-600 text-sm">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-3">Get in Touch Directly</h3>
                <p className="text-slate-500 text-sm mb-2">Email us at:</p>
                <a
                  href="mailto:sales@novus-me.com"
                  className="text-[#00AAE9] hover:underline font-medium text-sm"
                >
                  sales@novus-me.com
                </a>
                <p className="text-slate-500 text-sm mt-4 mb-1">Office address:</p>
                <address className="not-italic text-slate-600 text-sm leading-relaxed">
                  Doha,<br />
                  Qatar
                </address>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <ContactFormSection embedded />
            </div>
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}
