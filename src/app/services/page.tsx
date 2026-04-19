import { InnerPageLayout } from "@/components/InnerPageLayout";
import { ServicesSection } from "@/components/ServicesSection";
import { ComplianceCTASection } from "@/components/ComplianceCTASection";

export const metadata = {
  title: "IT Services | Novus Technologies",
  description:
    "Explore our full suite of enterprise-grade IT services including managed IT, cloud, cybersecurity, and compliance solutions.",
};

export default function ServicesPage() {
  return (
    <InnerPageLayout
      title="Our Services"
      subtitle="Enterprise-grade IT solutions designed to secure, optimize, and scale your business infrastructure."
      breadcrumbs={[{ label: "Services" }]}
    >
      <div className="-mt-8">
        <ServicesSection />
      </div>
      <ComplianceCTASection />
    </InnerPageLayout>
  );
}
