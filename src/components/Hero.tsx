import Image from "next/image";
import { ArrowRight, FolderOpen } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/construction.jpeg"
          alt="Commercial roofing project"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-white/90">
              Over 23 Years of Excellence
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.08] tracking-tight">
            We are the{" "}
            <span className="text-primary">quality roofing contractor</span>{" "}
            for your project.
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed max-w-xl">
            &ldquo;Nothing Beats a TEAM!&rdquo; — Proudly serving Hawaii, Guam,
            Palau, the Marshall Islands, and Alaska for over 23 years.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-primary rounded-2xl transition-all duration-300 hover:bg-primary-hover hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Get a Quote
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-white/10 backdrop-blur-sm border border-white/25 rounded-2xl transition-all duration-300 hover:bg-white/20 hover:-translate-y-1"
            >
              <FolderOpen size={18} />
              View Our Projects
            </a>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-md">
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-white">23+</p>
              <p className="mt-1 text-sm text-white/60">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-white">5</p>
              <p className="mt-1 text-sm text-white/60">Regions Served</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-white">100%</p>
              <p className="mt-1 text-sm text-white/60">Fully Insured</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent" />
    </section>
  );
}
