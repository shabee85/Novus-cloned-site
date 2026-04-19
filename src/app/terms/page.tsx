import { InnerPageLayout } from "@/components/InnerPageLayout";

export const metadata = {
  title: "Terms of Service | Novus Technologies",
};

export default function TermsPage() {
  return (
    <InnerPageLayout
      title="Terms of Service"
      subtitle="Last updated: April 2026"
      breadcrumbs={[{ label: "Terms of Service" }]}
    >
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            {[
              {
                heading: "1. Acceptance of Terms",
                body: "By accessing and using the Novus Technologies website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.",
              },
              {
                heading: "2. Services Description",
                body: "Novus Technologies provides enterprise IT services including managed IT, cloud solutions, cybersecurity, and compliance services. Specific service terms are outlined in individual service agreements and Statements of Work (SOW).",
              },
              {
                heading: "3. Intellectual Property",
                body: "All content on this website, including text, graphics, logos, and software, is the property of Novus Technologies and is protected by applicable intellectual property laws. Our proprietary frameworks, including the Novus Technologies Security Governance Framework™, are our exclusive property.",
              },
              {
                heading: "4. Limitation of Liability",
                body: "Novus Technologies shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our website or services. Our liability is limited to the fees paid for the specific service giving rise to the claim.",
              },
              {
                heading: "5. Contact",
                body: "For questions regarding these Terms of Service, please contact us at sales@novus-me.com.",
              },
            ].map((section) => (
              <div key={section.heading} className="mb-8">
                <h2 className="text-xl font-bold text-slate-900 mb-3">{section.heading}</h2>
                <p className="text-slate-600 leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}
