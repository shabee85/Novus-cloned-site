import { AwardIcon, CheckIcon } from "./icons";

const certifications = [
  {
    code: "ISO 27001:2022",
    title: "Information Security Management",
    description:
      "Certified for establishing, implementing, maintaining, and continually improving an information security management system. This ensures your data is protected by global best practices in confidentiality, integrity, and availability.",
  },
  {
    code: "ISO/IEC 20000-1:2018",
    title: "IT Service Management",
    description:
      "Certified for excellence in IT service management. This validation guarantees that our service delivery processes—from incident management to change requests—are efficient, reliable, and aligned with international quality standards.",
  },
];

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-[#00AAE9] uppercase tracking-widest">
            Globally Recognized Standards
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Enterprise-Grade Security & Compliance
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            We maintain the highest standards of operational excellence and security to
            protect your most critical infrastructure.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#e8f8fe] rounded-full">
              <AwardIcon className="w-4 h-4 text-[#00AAE9]" />
              <span className="text-sm font-semibold text-[#0080b8]">Certified Excellence</span>
            </div>
            <p className="mt-3 text-slate-500 text-sm">
              We don&apos;t just claim security and quality; we prove it through rigorous international audits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.code}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#00AAE9] rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#00AAE9] uppercase tracking-wider mb-1">
                      {cert.code}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3">{cert.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{cert.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
