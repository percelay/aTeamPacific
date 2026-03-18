import {
  HardHat,
  RotateCcw,
  Wrench,
  ClipboardCheck,
  Layers,
  Hammer,
} from "lucide-react";

const services = [
  {
    icon: HardHat,
    title: "New Roof Installation",
    description:
      "Complete commercial roof installations using top-grade materials with outstanding warranties.",
  },
  {
    icon: RotateCcw,
    title: "Re-Roofing or Roof Replacement",
    description:
      "Full roof replacement services to restore and upgrade your commercial building's protection.",
  },
  {
    icon: Wrench,
    title: "Roof Repair",
    description:
      "Expert repairs to extend the life of your existing roof and prevent costly damage.",
  },
  {
    icon: ClipboardCheck,
    title: "Roof Maintenance",
    description:
      "Proactive maintenance programs to keep your commercial roof in peak condition year-round.",
  },
];

const expertise = [
  "Single ply membrane",
  "Clay/concrete tile & shake",
  "Metal roofing",
  "Modified bituminous",
  "Gutters",
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-6">
            Our Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Comprehensive Commercial{" "}
            <span className="text-primary">Roofing Solutions</span>
          </h2>
          <p className="mt-4 text-lg text-text-muted">
            We offer comprehensive commercial roofing solutions:
          </p>
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative p-8 bg-bg rounded-2xl border border-border-light transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-light transition-colors duration-300 group-hover:bg-primary">
                <service.icon
                  size={26}
                  className="text-primary transition-colors duration-300 group-hover:text-white"
                />
              </div>
              <h3 className="mt-6 text-lg font-bold">{service.title}</h3>
              <p className="mt-3 text-sm text-text-muted leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Expertise banner */}
        <div className="mt-16 p-8 lg:p-12 bg-bg rounded-2xl border border-border-light">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-light">
                  <Layers size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold">
                  Experienced Roofing Contractor
                </h3>
              </div>
              <p className="text-text-muted leading-relaxed">
                Whether it&rsquo;s single ply membrane, clay/concrete tile &amp;
                shake, metal roofing, modified bituminous, or gutters, we are
                experts in installation and have factory-trained and approved
                installers.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {expertise.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-surface rounded-xl border border-border-light text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <Hammer size={16} className="text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
