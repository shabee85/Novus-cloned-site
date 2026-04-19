import { InnerPageLayout } from "@/components/InnerPageLayout";
import { ComplianceCTASection } from "@/components/ComplianceCTASection";
import { CheckIcon } from "@/components/icons";

export const metadata = {
  title: "About Novus Technologies | Who We Are",
  description:
    "Novus Technologies is an enterprise IT services company specializing in managed IT, cloud, cybersecurity, and compliance for SaaS and regulated industries.",
};

const values = [
  { title: "Security-First", description: "Every solution we architect is built with security as a foundational requirement, not an afterthought." },
  { title: "Outcome-Driven", description: "We measure success by the business results we deliver — not by the hours we bill." },
  { title: "Compliance-Ready", description: "We understand regulated industries and build compliance into every engagement from day one." },
  { title: "Transparent Partnership", description: "We work as an extension of your team with clear communication, documentation, and accountability." },
];

const certifications = [
  "ISO 27001:2022 — Information Security Management",
  "ISO/IEC 20000-1:2018 — IT Service Management",
  "AWS Certified Solutions Architects",
  "Microsoft Azure Certified Professionals",
  "Certified Information Systems Security Professionals (CISSP)",
];

export default function AboutPage() {
  return (
    <InnerPageLayout
      title="Who We Are"
      subtitle="Novus Technologies is an enterprise IT services partner for SaaS companies and compliance-driven businesses."
      breadcrumbs={[{ label: "About" }]}
    >
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          {/* Mission */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">Our Mission</h2>
            <p className="text-slate-600 text-lg leading-relaxed max-w-3xl">
              We exist to give growing businesses access to enterprise-grade IT operations, security, and compliance
              infrastructure — without the cost and complexity of building it in-house. We become your IT team, your
              security team, and your compliance partner, all in one.
            </p>
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">Our Values</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value) => (
                <div key={value.title} className="bg-slate-50 rounded-2xl p-7 border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{value.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">Certifications & Expertise</h2>
            <ul className="space-y-3">
              {certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#ceeefb] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckIcon className="w-3 h-3 text-[#00AAE9]" />
                  </div>
                  <span className="text-slate-700">{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Headquarters</h2>
            <p className="text-slate-600">
              Doha,<br />
              Qatar
            </p>
            <p className="mt-3">
              <a href="mailto:sales@novus-me.com" className="text-[#00AAE9] hover:underline">
                sales@novus-me.com
              </a>
            </p>
          </div>
        </div>
      </section>
      <ComplianceCTASection />
    </InnerPageLayout>
  );
}
