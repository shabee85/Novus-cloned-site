import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MetricsSection } from "@/components/MetricsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { KeyCapabilitiesSection } from "@/components/KeyCapabilitiesSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { OutcomesSection } from "@/components/OutcomesSection";
import { GovernanceFrameworkSection } from "@/components/GovernanceFrameworkSection";
import { MaturityAssessmentSection } from "@/components/MaturityAssessmentSection";
import { ConsultationPromptSection } from "@/components/ConsultationPromptSection";
import { CostReductionCTASection } from "@/components/CostReductionCTASection";
import { BlogSection } from "@/components/BlogSection";
import { ComplianceCTASection } from "@/components/ComplianceCTASection";
import { FAQSection } from "@/components/FAQSection";
import { ContactFormSection } from "@/components/ContactFormSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <MetricsSection />
        <ServicesSection />
        <KeyCapabilitiesSection />
        <IndustriesSection />
        <CertificationsSection />
        <OutcomesSection />
        <GovernanceFrameworkSection />
        <MaturityAssessmentSection />
        <ConsultationPromptSection />
        <CostReductionCTASection />
        <BlogSection />
        <ComplianceCTASection />
        <FAQSection />
        <ContactFormSection />
      </main>
      <Footer />
    </>
  );
}
