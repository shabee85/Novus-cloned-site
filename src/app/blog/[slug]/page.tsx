import { InnerPageLayout } from "@/components/InnerPageLayout";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

const blogPosts: Record<string, { title: string; category: string; date: string; readTime: string; content: string }> = {
  "identity-security-2026-close-enterprise-gaps-before-ai": {
    title: "Identity Security in 2026: How to Close Enterprise Gaps Before AI Exploits Them",
    category: "Security & Compliance",
    date: "Apr 8, 2026",
    readTime: "8 min read",
    content: `Identity security has become the most critical battleground in enterprise cybersecurity. As AI adoption accelerates across organizations, the attack surface for identity-based threats has expanded dramatically.

**The Growing Identity Gap**

Modern enterprises manage thousands of identities across cloud platforms, SaaS applications, and on-premises systems. Each identity represents a potential entry point for attackers — and AI-powered threat actors are exploiting these gaps faster than ever.

Key vulnerabilities include:
- Orphaned accounts from departed employees
- Over-privileged service accounts with excessive permissions
- Weak or reused credentials across systems
- Lack of MFA enforcement for privileged access
- Poor visibility into third-party and machine identities

**Zero Trust as the Foundation**

Zero Trust Architecture (ZTA) treats every identity as potentially compromised until proven otherwise. In 2026, this is no longer optional — it's the baseline expectation for enterprise security.

Core Zero Trust identity principles:
- Verify explicitly: Always authenticate and authorize based on all available data
- Use least-privilege access: Limit user access with just-in-time and just-enough-access
- Assume breach: Minimize blast radius and segment access

**Practical Steps for 2026**

1. Conduct a full identity inventory across all systems
2. Implement privileged access management (PAM) for all admin accounts
3. Deploy MFA universally — especially for remote access
4. Automate identity lifecycle management (joiner-mover-leaver processes)
5. Integrate Identity Threat Detection and Response (ITDR) tools

The organizations that get identity security right in 2026 will be positioned to safely adopt AI tools. Those that don't will face AI-accelerated attacks on their most vulnerable surface.`,
  },
  "cybersecurity-compliance-checklist-for-smbs-2026": {
    title: "Cybersecurity Compliance Checklist for SMBs in 2026: How to Stay Audit-Ready",
    category: "Compliance",
    date: "Apr 7, 2026",
    readTime: "8 min read",
    content: `Compliance requirements continue to evolve in 2026, and SMBs face increasing pressure from customers, insurers, and regulators. The good news: with the right checklist and approach, audit readiness is achievable without enterprise-level budgets.

**Why Compliance Matters for SMBs**

Enterprise customers now routinely require SOC 2 Type II, ISO 27001, or equivalent certifications before signing contracts. Cyber insurance premiums have surged, with insurers requiring documented security controls. Regulatory requirements (HIPAA, PCI DSS, GDPR) carry significant penalties for non-compliance.

**The 2026 SMB Compliance Checklist**

**Access Control**
- [ ] Multi-factor authentication on all critical systems
- [ ] Role-based access control (RBAC) documented and enforced
- [ ] Privileged access management for admin accounts
- [ ] Quarterly access reviews

**Asset Management**
- [ ] Complete inventory of hardware and software assets
- [ ] Approved software list (whitelist)
- [ ] Mobile device management (MDM) deployed

**Incident Response**
- [ ] Documented incident response plan
- [ ] Tabletop exercises conducted annually
- [ ] Breach notification procedures defined

**Data Protection**
- [ ] Data classification policy
- [ ] Encryption at rest and in transit
- [ ] Data retention and disposal procedures

**Vendor Management**
- [ ] Vendor risk assessments conducted
- [ ] Security questionnaires for critical vendors
- [ ] Contract security requirements

The key to audit readiness is continuous compliance — not a one-time sprint. Build these controls into your operations, and your next audit will be a confirmation, not a scramble.`,
  },
  "ai-security-for-smbs-2026-microsoft-365-copilot-chatgpt-business-ai-tools": {
    title: "AI Security for SMBs in 2026: How to Secure Microsoft 365 Copilot, ChatGPT, and Business AI Tools",
    category: "Cybersecurity",
    date: "Apr 2, 2026",
    readTime: "8 min read",
    content: `AI tools have moved from experimental to essential for most SMBs in 2026. Microsoft 365 Copilot, ChatGPT Enterprise, and dozens of AI-powered SaaS tools are now part of the daily workflow. But most SMBs have deployed these tools without adequate security controls.

**The AI Data Leakage Problem**

The biggest security risk with AI tools is unintentional data exfiltration. Employees are sharing sensitive information — customer data, financial records, proprietary code — with AI tools that may retain this data for training purposes.

Common scenarios:
- Employees pasting customer PII into ChatGPT for analysis
- Copilot accessing sensitive SharePoint documents it shouldn't see
- AI writing tools storing confidential business plans on vendor servers

**Securing Microsoft 365 Copilot**

Microsoft 365 Copilot inherits existing M365 permissions. If your permissions are overly broad, Copilot will expose data it shouldn't. Before deploying Copilot:

1. Run a permissions audit — identify overshared SharePoint sites and OneDrive folders
2. Implement sensitivity labels on all confidential documents
3. Configure Copilot to respect sensitivity labels
4. Enable Microsoft Purview for data governance
5. Review and restrict Copilot access for high-risk data categories

**AI Acceptable Use Policy**

Every SMB deploying AI tools in 2026 needs a written AI Acceptable Use Policy that covers:
- What data can and cannot be shared with AI tools
- Approved AI tools list (others are prohibited)
- Data handling requirements for AI outputs
- Consequences for policy violations

**Building an AI Governance Framework**

The organizations winning at AI security in 2026 treat AI governance like they treat any other security control: documented, enforced, and continuously monitored. Start with your highest-risk AI tools, implement controls, and expand from there.`,
  },
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({ slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts[slug];

  if (!post) {
    return (
      <InnerPageLayout
        title="Article Not Found"
        breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: "Not Found" }]}
      >
        <div className="py-24 text-center">
          <p className="text-slate-500 mb-6">This article is not available.</p>
          <Link href="/blog" className="text-[#00AAE9] hover:underline font-semibold">
            View all articles
          </Link>
        </div>
      </InnerPageLayout>
    );
  }

  const categoryColors: Record<string, string> = {
    "Security & Compliance": "bg-[#ceeefb] text-[#0080b8]",
    Compliance: "bg-green-100 text-green-700",
    Cybersecurity: "bg-purple-100 text-purple-700",
  };

  return (
    <InnerPageLayout
      title={post.title}
      breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.category }]}
    >
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <article className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[post.category] ?? "bg-slate-100 text-slate-600"}`}>
                {post.category}
              </span>
              <span className="text-sm text-slate-400">{post.date} · {post.readTime}</span>
            </div>

            <div className="prose prose-slate max-w-none">
              {post.content.split("\n\n").map((paragraph, i) => {
                if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                  return (
                    <h2 key={i} className="text-2xl font-bold text-slate-900 mt-10 mb-4">
                      {paragraph.replace(/\*\*/g, "")}
                    </h2>
                  );
                }
                if (paragraph.includes("\n- ") || paragraph.includes("\n[ ] ")) {
                  const [heading, ...items] = paragraph.split("\n");
                  return (
                    <div key={i} className="my-6">
                      {heading && <p className="text-slate-700 font-medium mb-3">{heading.replace(/\*\*/g, "")}</p>}
                      <ul className="space-y-2">
                        {items.filter(Boolean).map((item, j) => (
                          <li key={j} className="flex items-start gap-2 text-slate-600 text-sm">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>{item.replace(/^- /, "").replace(/^\[ \] /, "").replace(/\*\*/g, "")}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                }
                if (/^\d+\./.test(paragraph)) {
                  const lines = paragraph.split("\n").filter(Boolean);
                  return (
                    <ol key={i} className="space-y-2 my-6">
                      {lines.map((line, j) => (
                        <li key={j} className="flex items-start gap-2 text-slate-600 text-sm">
                          <span className="text-[#00AAE9] font-semibold flex-shrink-0">{j + 1}.</span>
                          <span>{line.replace(/^\d+\. /, "").replace(/\*\*/g, "")}</span>
                        </li>
                      ))}
                    </ol>
                  );
                }
                return (
                  <p key={i} className="text-slate-600 leading-relaxed my-4">
                    {paragraph.replace(/\*\*/g, "")}
                  </p>
                );
              })}
            </div>

            <div className="mt-12 pt-8 border-t border-slate-200 flex items-center justify-between">
              <Link href="/blog" className="text-sm text-slate-500 hover:text-[#00AAE9] transition-colors">
                ← Back to Blog
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#00AAE9] hover:bg-[#0092ca] text-white font-semibold rounded-xl transition-colors text-sm"
              >
                Talk to an Expert
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </article>
        </div>
      </section>
    </InnerPageLayout>
  );
}
