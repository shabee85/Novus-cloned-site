import { InnerPageLayout } from "@/components/InnerPageLayout";
import { ArrowRightIcon } from "@/components/icons";
import Link from "next/link";

export const metadata = {
  title: "Blog | Novus Technologies",
  description:
    "Expert insights on cloud strategy, cybersecurity, compliance, and managed IT services for modern enterprises.",
};

const posts = [
  {
    href: "/blog/identity-security-2026-close-enterprise-gaps-before-ai",
    category: "Security & Compliance",
    date: "Apr 8, 2026",
    readTime: "8 min read",
    title: "Identity Security in 2026: How to Close Enterprise Gaps Before AI Exploits Them",
    description:
      "Identity gaps are expanding in 2026 as AI adoption accelerates. Learn how to close enterprise identity vulnerabilities before AI exploits them—practical strategies for IAM, Zero Trust, and AI governance.",
  },
  {
    href: "/blog/cybersecurity-compliance-checklist-for-smbs-2026",
    category: "Compliance",
    date: "Apr 7, 2026",
    readTime: "8 min read",
    title: "Cybersecurity Compliance Checklist for SMBs in 2026: How to Stay Audit-Ready",
    description:
      "Navigating compliance requirements can be overwhelming. Discover our comprehensive 2026 cybersecurity compliance checklist designed specifically to help SMBs achieve and maintain audit readiness without enterprise-level budgets.",
  },
  {
    href: "/blog/ai-security-for-smbs-2026-microsoft-365-copilot-chatgpt-business-ai-tools",
    category: "Cybersecurity",
    date: "Apr 2, 2026",
    readTime: "8 min read",
    title: "AI Security for SMBs in 2026: How to Secure Microsoft 365 Copilot, ChatGPT, and Business AI Tools",
    description:
      "Learn how SMBs can securely adopt Microsoft 365 Copilot, ChatGPT, and business AI tools in 2026 with practical controls to reduce data leakage and compliance risks.",
  },
];

const categoryColors: Record<string, string> = {
  "Security & Compliance": "bg-[#ceeefb] text-[#0080b8]",
  Compliance: "bg-green-100 text-green-700",
  Cybersecurity: "bg-purple-100 text-purple-700",
};

export default function BlogPage() {
  return (
    <InnerPageLayout
      title="Latest Insights & Resources"
      subtitle="Stay ahead with expert guides on cloud strategy, compliance, and cybersecurity."
      breadcrumbs={[{ label: "Blog" }]}
    >
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {posts.map((post) => (
              <Link
                key={post.href}
                href={post.href}
                className="group bg-white rounded-2xl border border-slate-200 hover:border-[#c8f0fb] hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-4">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        categoryColors[post.category] ?? "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {post.category}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mb-3">
                    {post.date} · {post.readTime}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-3 group-hover:text-[#00AAE9] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 flex-1">
                    {post.description}
                  </p>
                </div>
                <div className="px-6 pb-5">
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#00AAE9] group-hover:gap-2 transition-all">
                    Read Article
                    <ArrowRightIcon className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}
