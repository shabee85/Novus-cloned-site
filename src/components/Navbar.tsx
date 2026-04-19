"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MenuIcon, XIcon, ChevronDownIcon, NovusLogo } from "./icons";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/services", hasMenu: true },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Industries", href: "/who-we-serve" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/who-we-are" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Managed IT Services", href: "/services/managed-it-services" },
  { label: "SaaS Security & Compliance", href: "/services/saas-security-compliance-readiness" },
  { label: "Enterprise Hosting", href: "/services/enterprise-hosting" },
  { label: "Infrastructure Operations", href: "/services/infrastructure-operations" },
  { label: "Cloud Services", href: "/services/cloud-services" },
  { label: "Microsoft 365 & Modern Workplace", href: "/services/microsoft-365-modern-workplace" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#263365]/95 backdrop-blur-sm shadow-lg py-3 md:py-4"
          : "bg-[#263365]/90 py-5 md:py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <NovusLogo light className="h-12 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasMenu ? (
                <div key={link.label} className="relative">
                  <button
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                    className="flex items-center gap-1 px-3 py-2 text-[15px] font-bold text-white hover:text-[#a3e5fb] transition-colors"
                  >
                    {link.label}
                    <ChevronDownIcon className="w-4 h-4" />
                  </button>
                  {servicesOpen && (
                    <div
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50"
                    >
                      {serviceLinks.map((s) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#00AAE9] transition-colors"
                        >
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-[15px] font-bold text-white hover:text-[#a3e5fb] transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="px-5 py-2.5 bg-[#00AAE9] hover:bg-[#0092ca] text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#263365] border-t border-slate-700 px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-3 text-[15px] font-semibold text-white border-b border-slate-700/50 hover:text-[#a3e5fb] transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-4 block text-center px-5 py-3 bg-[#00AAE9] text-white text-sm font-semibold rounded-lg"
            onClick={() => setMobileOpen(false)}
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
}
