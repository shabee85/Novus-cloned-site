import { InnerPageLayout } from "@/components/InnerPageLayout";
import { IndustriesSection } from "@/components/IndustriesSection";
import { ComplianceCTASection } from "@/components/ComplianceCTASection";

export const metadata = {
  title: "Industries We Serve | Novus Technologies",
  description:
    "Novus Technologies delivers specialized IT services for life sciences, SaaS, financial services, and healthcare industries.",
};

export default function IndustriesPage() {
  return (
    <InnerPageLayout
      title="Industries We Serve"
      subtitle="Purpose-built IT solutions for regulated, high-growth, and compliance-driven industries."
      breadcrumbs={[{ label: "Industries" }]}
    >
      <div className="pt-8 pb-4">
        <IndustriesSection />
      </div>
      <ComplianceCTASection />
    </InnerPageLayout>
  );
}
