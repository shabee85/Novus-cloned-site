import Link from "next/link";
import { ArrowRightIcon } from "./icons";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[90dvh] w-full flex items-center justify-center overflow-hidden bg-[#263365] pt-20"
    >
      {/* Dark background overlay */}
      <div className="absolute inset-0 z-0 bg-[#1c2858]" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,102,204,0.15),transparent)]" />

      <div className="container relative z-10 px-4 md:px-6 py-20 flex flex-col items-center justify-center text-center">
        <div className="max-w-5xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            24×7 Ops | 99.99% Uptime | Risk Minimized
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white tracking-tight mb-6"
            style={{ letterSpacing: "-1.8px", lineHeight: 1 }}>
            Enterprise IT Services For{" "}
            <span className="text-[#5cd3f7]">SaaS</span> and{" "}
            <span className="text-[#5cd3f7]">Compliance</span> Driven Businesses
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-slate-200 font-medium mb-10 max-w-3xl mx-auto leading-relaxed">
            Multi-cloud management, security-first operations, and compliance-ready
            infrastructure for SaaS and modern enterprises.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#00AAE9] hover:bg-[#0092ca] text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#00AAE9]/25 text-base"
            >
              Get Your Optimization Plan
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold rounded-xl transition-all duration-200 text-base"
            >
              Speak with an Expert
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
