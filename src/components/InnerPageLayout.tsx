import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ArrowRightIcon } from "./icons";
import Link from "next/link";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface InnerPageLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  dark?: boolean;
}

export function InnerPageLayout({
  children,
  title,
  subtitle,
  breadcrumbs,
  dark = false,
}: InnerPageLayoutProps) {
  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Page Hero */}
        <section
          className={`pt-32 pb-16 ${dark ? "bg-[#263365] text-white" : "bg-[#1c2858] text-white"}`}
        >
          <div className="container mx-auto px-4 md:px-6">
            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav className="flex items-center gap-2 text-sm text-slate-400 mb-6">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                {breadcrumbs.map((crumb, i) => (
                  <span key={i} className="flex items-center gap-2">
                    <ArrowRightIcon className="w-3 h-3" />
                    {crumb.href ? (
                      <Link href={crumb.href} className="hover:text-white transition-colors">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-slate-300">{crumb.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            )}
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              {title}
            </h1>
            {subtitle && (
              <p className="text-lg text-slate-300 max-w-2xl">{subtitle}</p>
            )}
          </div>
        </section>

        {children}
      </main>
      <Footer />
    </>
  );
}
