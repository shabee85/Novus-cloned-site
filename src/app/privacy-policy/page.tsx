import { InnerPageLayout } from "@/components/InnerPageLayout";

export const metadata = {
  title: "Privacy Policy | Novus Technologies",
};

export default function PrivacyPolicyPage() {
  return (
    <InnerPageLayout
      title="Privacy Policy"
      subtitle="Last updated: April 2026"
      breadcrumbs={[{ label: "Privacy Policy" }]}
    >
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto prose prose-slate">
            {[
              {
                heading: "1. Information We Collect",
                body: "We collect information you provide directly to us, such as when you fill out a contact form, request a consultation, or communicate with us via email. This may include your name, email address, company name, phone number, and information about your IT needs.",
              },
              {
                heading: "2. How We Use Your Information",
                body: "We use the information we collect to respond to your inquiries, provide our services, send you relevant information about our services and insights, improve our website and services, and comply with legal obligations.",
              },
              {
                heading: "3. Information Sharing",
                body: "We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and providing our services, subject to confidentiality agreements.",
              },
              {
                heading: "4. Data Security",
                body: "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. As an ISO 27001:2022 certified organization, security is central to everything we do.",
              },
              {
                heading: "5. Contact Us",
                body: "If you have questions about this Privacy Policy or our data practices, please contact us at sales@novus-me.com.",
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
