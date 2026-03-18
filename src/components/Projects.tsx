import { ImageIcon } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-6">
            Our Work
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="mt-4 text-lg text-text-muted">
            Image Gallery of Completed Roofing Projects
          </p>
        </div>

        {/* Placeholder gallery grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="group relative aspect-[4/3] rounded-2xl bg-bg border-2 border-dashed border-border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center text-text-muted/40">
                <ImageIcon size={48} strokeWidth={1} />
                <span className="mt-3 text-sm font-medium">
                  Project Photo {i + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
