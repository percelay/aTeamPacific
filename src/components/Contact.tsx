import { MapPin, Phone, Printer, Mail, BadgeCheck } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left – Contact info */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-6">
              Contact Us
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Let&rsquo;s Start Your{" "}
              <span className="text-primary">Project</span>
            </h2>
            <p className="mt-4 text-lg text-text-muted">
              Reach out to discuss your commercial roofing needs. Our team is
              ready to help.
            </p>

            <div className="mt-10 space-y-6">
              {[
                {
                  icon: MapPin,
                  label: "Address",
                  value: "91-567 Nukuawa Street, Kapolei, HI 96707",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "(808) 682-8096",
                  href: "tel:8086828096",
                },
                {
                  icon: Printer,
                  label: "Fax",
                  value: "(808) 682-8097",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "info@ateampacific.com",
                  href: "mailto:info@ateampacific.com",
                },
                {
                  icon: BadgeCheck,
                  label: "License",
                  value: "Hawaii Contractors License #CT-29003",
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-light shrink-0">
                    <Icon size={22} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-muted">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-base font-medium text-text-main transition-colors duration-200 hover:text-primary"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-base font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right – Contact form */}
          <div className="p-8 lg:p-10 bg-bg rounded-2xl border border-border-light shadow-sm">
            <h3 className="text-xl font-bold mb-6">Get a Quote</h3>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-text-muted mb-2"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-text-main placeholder:text-text-muted/50 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-text-muted mb-2"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-text-main placeholder:text-text-muted/50 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-text-muted mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-text-main placeholder:text-text-muted/50 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-text-muted mb-2"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-text-main placeholder:text-text-muted/50 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="(808) 000-0000"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-text-muted mb-2"
                >
                  Project Details
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-text-main placeholder:text-text-muted/50 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                  placeholder="Tell us about your roofing project..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 text-base font-semibold text-white bg-primary rounded-xl transition-all duration-200 hover:bg-primary-hover hover:-translate-y-0.5 shadow-sm hover:shadow-md"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
