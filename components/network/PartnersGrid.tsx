import SectionHeading from "@/components/ui/SectionHeading";
import { partnerCategories } from "@/content/partners";

export default function PartnersGrid() {
  return (
    <section className="container-tix pb-16">
      <SectionHeading
        eyebrow="Partnership Categories"
        title="Our Partners"
        description="TISPA operates the critical routing nodes that anchor national web traffic. By linking ISPs, content caches, and financial networks locally, we establish a faster, more secure, and sovereign internet ecosystem."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {partnerCategories.map((category) => (
          <div
            key={category.title}
            className="flex flex-col justify-between rounded-2xl border border-brand-blue bg-white p-8 shadow-sm"
          >
            <div>
              {/* Accent Line Indicator */}
              <div className="w-8 h-1 bg-brand-blue rounded-full mb-4" />
              
              <h3 className="text-lg font-extrabold text-navy-900">{category.title}</h3>
              <p className="mt-3 text-xs md:text-sm leading-relaxed text-ink-600">
                {category.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-surface-border">
              {category.partners.map((p) => (
                <span
                  key={p}
                  className="rounded-full bg-surface-light px-3.5 py-1.5 text-xs font-semibold text-navy-900 border border-surface-border"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}