import Link from "next/link";
import { LinkedInIcon, TwitterIcon, FacebookIcon, NovusLogo } from "./icons";

const coreServices = [
  { label: "Managed IT Services", href: "/services/managed-it-services" },
  { label: "SaaS Security & Compliance Readiness", href: "/services/saas-security-compliance-readiness" },
  { label: "Enterprise Hosting", href: "/services/enterprise-hosting" },
  { label: "Infrastructure Operations", href: "/services/infrastructure-operations" },
  { label: "Cloud Services", href: "/services/cloud-services" },
  { label: "Microsoft 365 & Modern Workplace", href: "/services/microsoft-365-modern-workplace" },
];

const resources = [
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Industries", href: "/who-we-serve" },
  { label: "About Novus", href: "/who-we-are" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#263365] text-white pt-16 pb-8 border-t border-slate-700">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-5">
              <NovusLogo light className="h-12 w-auto" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Enterprise-grade Managed IT Services, Cloud Solutions, and Cybersecurity for
              modern businesses. We secure, optimize, and scale your infrastructure.
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="https://www.linkedin.com/company/vgics-global/"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-4 h-4 text-slate-400 hover:text-white" />
              </Link>
              <Link
                href="https://twitter.com/vgics"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <TwitterIcon className="w-4 h-4 text-slate-400 hover:text-white" />
              </Link>
              <Link
                href="https://facebook.com/vgics"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4 text-slate-400 hover:text-white" />
              </Link>
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-5">
              Core Services
            </h4>
            <ul className="space-y-3">
              {coreServices.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-5">
              Resources
            </h4>
            <ul className="space-y-3">
              {resources.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-5">
              Contact Us
            </h4>
            <address className="not-italic">
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Doha,
                <br />
                Qatar
              </p>
              <a
                href="mailto:sales@novus-me.com"
                className="text-[#5cd3f7] hover:text-[#a3e5fb] text-sm transition-colors"
              >
                sales@novus-me.com
              </a>
            </address>
            <Link
              href="/contact"
              className="mt-5 inline-block px-5 py-2.5 bg-[#00AAE9] hover:bg-[#0092ca] text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            © 2026 Novus Technologies. All rights reserved.
          </p>
          <nav className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">
              Terms of Service
            </Link>
            <Link href="/sitemap" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">
              Sitemap
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
