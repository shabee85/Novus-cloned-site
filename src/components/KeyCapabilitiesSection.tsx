import { ScaleIcon, ShieldIcon, DollarSignIcon, ZapIcon, HeadphonesIcon, AwardIcon } from "./icons";

const capabilities = [
  {
    title: "Scalable Infrastructure",
    description: "Systems that expand with your business demand without performance bottlenecks.",
    Icon: ScaleIcon,
    iconBg: "bg-[#ceeefb]",
    iconColor: "text-[#00AAE9]",
  },
  {
    title: "Built-in Security",
    description: "Enterprise-grade security standards and protocols embedded into every solution.",
    Icon: ShieldIcon,
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
  },
  {
    title: "Cost Optimization",
    description: "Reduce operational waste and maximize budget efficiency through resource management.",
    Icon: DollarSignIcon,
    iconBg: "bg-teal-100",
    iconColor: "text-teal-600",
  },
  {
    title: "Fast Implementation",
    description: "Streamlined processes that accelerate your time-to-value.",
    Icon: ZapIcon,
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
  },
  {
    title: "Ongoing Support",
    description: "Continuous monitoring, maintenance, and optimization to ensure system health.",
    Icon: HeadphonesIcon,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    title: "Industry Certifications",
    description: "Certified experts in ISO, SOC2, AWS, and Azure best practices and standards.",
    Icon: AwardIcon,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
  },
];

export function KeyCapabilitiesSection() {
  return (
    <section id="insights" className="py-20 md:py-24 relative bg-slate-50">
      {/* Circuit-board inspired pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cpath d='M10 10h80v80H10z' fill='none' stroke='%23334155' stroke-width='0.5'/%3E%3Ccircle cx='10' cy='10' r='2' fill='%23334155'/%3E%3Ccircle cx='90' cy='90' r='2' fill='%23334155'/%3E%3Ccircle cx='10' cy='90' r='2' fill='%23334155'/%3E%3Ccircle cx='90' cy='10' r='2' fill='%23334155'/%3E%3Cpath d='M10 50h30M60 50h30M50 10v30M50 60v30' stroke='%23334155' stroke-width='0.5'/%3E%3Ccircle cx='50' cy='50' r='4' fill='none' stroke='%23334155' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: "100px 100px",
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Key Capabilities
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            In today&apos;s fast-paced digital landscape, you need a partner who can deliver
            reliability, strategic value, and measurable results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl ${cap.iconBg} flex items-center justify-center mb-5`}
              >
                <cap.Icon className={`w-6 h-6 ${cap.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{cap.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{cap.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
