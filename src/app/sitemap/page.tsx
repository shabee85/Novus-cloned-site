import { InnerPageLayout } from "@/components/InnerPageLayout";
import Link from "next/link";

export const metadata = {
  title: "Sitemap | Novus Technologies",
};

const siteMap = [
  {
    category: "Main Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Industries", href: "/who-we-serve" },
      { label: "Blog", href: "/blog" },
      { label: "About Us", href: "/who-we-are" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    category: "Services",
    links: [
      { label: "Managed IT Services", href: "/services/managed-it-services" },
      { label: "SaaS Security & Compliance Readiness", href: "/services/saas-security-compliance-readiness" },
      { label: "Enterprise Hosting", href: "/services/enterprise-hosting" },
      { label: "Infrastructure Operations", href: "/services/infrastructure-operations" },
      { label: "Cloud Services", href: "/services/cloud-services" },
      { label: "Microsoft 365 & Modern Workplace", href: "/services/microsoft-365-modern-workplace" },
    ],
  },
  {
    category: "Industries",
    links: [
      { label: "Life Sciences & Pharmacovigilance", href: "/who-we-serve/life-sciences" },
      { label: "SaaS & Technology Companies", href: "/who-we-serve/saas-technology" },
      { label: "Financial Services", href: "/who-we-serve/financial-services" },
      { label: "Healthcare & Regulated Data", href: "/who-we-serve/healthcare" },
    ],
  },
  {
    category: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <InnerPageLayout
      title="Sitemap"
      breadcrumbs={[{ label: "Sitemap" }]}
    >
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-10">
            {siteMap.map((group) => (
              <div key={group.category}>
                <h2 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                  {group.category}
                </h2>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[#00AAE9] hover:text-[#0080b8] hover:underline text-sm transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}
