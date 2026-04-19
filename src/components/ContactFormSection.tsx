"use client";

import { useState } from "react";

const serviceOptions = [
  "AI Security & Governance",
  "Application & Platform Support",
  "Cloud Services",
  "Compliance & Risk Management",
  "Compliance Services",
  "Cybersecurity Services",
  "Data Protection Services",
  "Enterprise Hosting",
  "GxP-Compliant IT Setup & Operations",
  "IT Consulting & Advisory",
  "IT Consulting Services",
  "Identity & Access Management Services",
  "Incident Response Services",
  "Infrastructure Operations",
  "Managed IT Services",
  "Microsoft 365 & Modern Workplace",
  "Network Security Services",
  "SaaS Security & Compliance Readiness",
  "Security Awareness Training",
  "Threat Intelligence Services",
  "Vulnerability Management Services",
];

interface ContactFormSectionProps {
  embedded?: boolean;
}

export function ContactFormSection({ embedded = false }: ContactFormSectionProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const wrapperClass = embedded
    ? "py-10 bg-[#263365] border border-white/10 rounded-2xl relative shadow-xl"
    : "py-16 md:py-20 bg-[#263365] border border-white/10 rounded-2xl relative shadow-2xl mx-4 md:mx-6 lg:mx-auto max-w-6xl mb-16";

  return (
    <section
      id="contact-form-section"
      className={wrapperClass}
    >
      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_top,rgba(0,102,204,0.1),transparent_60%)]" />

      <div className="relative z-10 px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Request a Consultation
          </h2>
          <p className="text-slate-300 text-sm">
            Schedule a free session to discuss your IT requirements.
          </p>
        </div>

        {submitted ? (
          <div className="max-w-md mx-auto text-center py-12">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Consultation Scheduled!</h3>
            <p className="text-slate-300 text-sm">We&apos;ll be in touch within 1 business day.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00AAE9] focus:ring-1 focus:ring-[#00AAE9] transition text-sm"
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Work Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00AAE9] focus:ring-1 focus:ring-[#00AAE9] transition text-sm"
                  placeholder="john@company.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Company Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00AAE9] focus:ring-1 focus:ring-[#00AAE9] transition text-sm"
                  placeholder="Acme Corp"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Company Website <span className="text-red-400">*</span>
                </label>
                <input
                  type="url"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00AAE9] focus:ring-1 focus:ring-[#00AAE9] transition text-sm"
                  placeholder="https://acme.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00AAE9] focus:ring-1 focus:ring-[#00AAE9] transition text-sm"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Service Interest <span className="text-red-400">*</span>
                </label>
                <select
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-300 focus:outline-none focus:border-[#00AAE9] focus:ring-1 focus:ring-[#00AAE9] transition text-sm appearance-none"
                  defaultValue=""
                >
                  <option value="" disabled className="bg-slate-800">Select a service</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-slate-800">{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Message / Details
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00AAE9] focus:ring-1 focus:ring-[#00AAE9] transition text-sm resize-none"
                placeholder="Tell us about your IT challenges or goals..."
              />
            </div>

            <p className="text-xs text-slate-500">
              By submitting this form, you agree to our Privacy Policy.
            </p>

            <button
              type="submit"
              className="w-full py-4 bg-[#00AAE9] hover:bg-[#0092ca] text-white font-semibold rounded-xl transition-colors shadow-lg text-sm"
            >
              Schedule Consultation
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
