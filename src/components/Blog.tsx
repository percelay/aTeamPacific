import { FileText } from "lucide-react";

export default function Blog() {
  return (
    <section id="blog" className="py-24 lg:py-32 bg-bg">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-6">
            Blog
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Roofing <span className="text-primary">Insights</span> and Company
            Updates
          </h2>
        </div>

        {/* Placeholder blog cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="group rounded-2xl bg-surface border border-border-light overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Placeholder image */}
              <div className="aspect-[16/10] bg-bg border-b border-border-light flex items-center justify-center text-text-muted/30">
                <FileText size={40} strokeWidth={1} />
              </div>

              {/* Card body */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
                  <span className="px-2.5 py-1 bg-primary-light text-primary font-semibold rounded-md">
                    Roofing
                  </span>
                  <span>Coming Soon</span>
                </div>
                <h3 className="text-lg font-bold leading-snug">
                  Blog Post Title {i + 1}
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  Stay tuned for roofing insights and company updates from A Team
                  Pacific Roofing, Inc.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
