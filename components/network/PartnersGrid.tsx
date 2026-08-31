import SectionHeading from "@/components/ui/SectionHeading";
import { partnerCategories } from "@/content/partners";

export default function PartnersGrid() {
  return (
    <section className="container-tix pb-16">
      <SectionHeading
        eyebrow="Partnership Categories"
        title="Our Partners"
        description="TIX operates the critical routing nodes that anchor national traffic. By linking ISPs, content providers, and licensed networks locally, we establish a faster, more secure internet ecosystem."
      />

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {partnerCategories.map((category) => (
          <div
            key={category.title}
            className="rounded-xl2 border border-surface-border p-5"
          >
            <h3 className="text-sm font-bold text-navy-900">{category.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-600">
              {category.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {category.partners.map((p) => (
                <span
                  key={p}
                  className="rounded-full bg-surface-light px-3 py-1 text-[11px] font-semibold text-navy-900"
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
