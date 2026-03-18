import Image from "next/image";
import { Users, Award, ShieldCheck } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-bg">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left – Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-6">
              About Us
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Nothing Beats a{" "}
              <span className="text-primary">TEAM!</span>
            </h2>

            <p className="mt-6 text-lg text-text-muted leading-relaxed">
              A Team Pacific Roofing, Inc. is a commercial roofing contractor
              whose management and field personnel have worked together for over
              23+ years. We take great pride in our Team! We use only top-grade
              materials with outstanding warranties. At A Team Pacific Roofing,
              Inc., &ldquo;Nothing Beats a TEAM!&rdquo; is not just a slogan;
              it&rsquo;s the focal point of every project that we do.
            </p>

            {/* Feature pills */}
            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {[
                { icon: Users, label: "23+ Year Team" },
                { icon: Award, label: "Top-Grade Materials" },
                { icon: ShieldCheck, label: "Outstanding Warranties" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 p-4 rounded-xl bg-surface border border-border-light transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-light">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <span className="text-sm font-semibold">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right – Logo showcase */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-lg mx-auto flex items-center justify-center rounded-3xl bg-surface border border-border-light overflow-hidden">
              <Image
                src="/images/logo.png"
                alt="A Team Pacific Roofing, Inc."
                width={500}
                height={500}
                className="w-3/4 h-auto object-contain"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl bg-primary/10 -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl bg-primary/5 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
