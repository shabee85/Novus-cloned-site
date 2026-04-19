const metrics = [
  { value: "30-40%", label: "Reduction in infrastructure costs" },
  { value: "99.99%", label: "Uptime SLA Guarantee" },
  { value: "90 Days", label: "Time to deploy enterprise cloud" },
  { value: "-85%", label: "Reduction in security incidents" },
  { value: "24x7", label: "Availability & Support" },
  { value: "15 min", label: "Response SLA" },
  { value: "≤4 hrs", label: "RTO (Recovery Time)" },
  { value: "≤2 hrs", label: "RPO (Recovery Point)" },
];

export function MetricsSection() {
  return (
    <section className="py-20 bg-[#1c2858] text-white overflow-hidden relative">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,204,0.08),transparent_70%)]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Measurable Business Outcomes
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            We don&apos;t just deliver technology; we deliver quantifiable results that
            drive your business forward.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="text-3xl md:text-4xl font-extrabold text-[#5cd3f7] mb-2">
                {metric.value}
              </div>
              <div className="text-sm text-slate-300 leading-snug">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
