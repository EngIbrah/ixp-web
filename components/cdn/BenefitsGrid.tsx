import SectionHeading from "@/components/ui/SectionHeading";
import { cdnBenefits, whyCdnCopy } from "@/content/cdn";

export default function BenefitsGrid() {
  return (
    <section className="container-tix py-16">
      <SectionHeading
        eyebrow={whyCdnCopy.eyebrow}
        title={whyCdnCopy.title}
        description={whyCdnCopy.description}
      />

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cdnBenefits.map((benefit) => (
          <div
            key={benefit.title}
            className="rounded-xl2 border border-surface-border p-5"
          >
            <h3 className="text-sm font-bold text-navy-900">{benefit.title}</h3>
            <span className="mt-1 block h-0.5 w-8 bg-brand-blue" />
            <p className="mt-3 text-xs leading-relaxed text-ink-600">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
