import { ShieldCheck, Mountain, Trophy } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    badge: "Safety is Our Top Priority",
    title: "A Safe Work Environment",
    description:
      "Our safety program stresses the importance of safety awareness, and we ensure every employee knows how to create a safe work environment. Over the years, our team has worked diligently to guarantee each job site is a SAFE job site.",
  },
  {
    icon: Mountain,
    badge: "Able to Work Under Many Different Conditions",
    title: "Adaptable and Ready",
    description:
      "We are able to get the job done on many different building types as well as in harsh or remote conditions.",
  },
  {
    icon: Trophy,
    badge: "Committed to Quality",
    title: "Honest, Dependable, and Always Improving",
    description:
      "We are a professional, ethical, and experienced roofing contractor committed to quality. We are proud GCA members and a fully insured roofer.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-bg">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-6">
            Why Choose Us
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Built on <span className="text-primary">Trust</span>,{" "}
            Driven by <span className="text-primary">Excellence</span>
          </h2>
        </div>

        {/* Feature cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-8 lg:p-10 bg-surface rounded-2xl border border-border-light transition-all duration-300 hover:-translate-y-1 hover:shadow-lg overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />

              {/* Number watermark */}
              <span className="absolute top-6 right-8 text-7xl font-bold text-border-light transition-colors duration-300 group-hover:text-primary/10 select-none">
                0{index + 1}
              </span>

              <div className="relative">
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-light transition-colors duration-300 group-hover:bg-primary">
                  <feature.icon
                    size={26}
                    className="text-primary transition-colors duration-300 group-hover:text-white"
                  />
                </div>

                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary">
                  {feature.badge}
                </p>

                <h3 className="mt-2 text-xl font-bold">{feature.title}</h3>

                <p className="mt-4 text-text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
