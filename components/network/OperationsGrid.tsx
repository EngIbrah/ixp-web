import SectionHeading from "@/components/ui/SectionHeading";
import { ixpLocations, ixOperationsCopy } from "@/content/ixps";

export default function OperationsGrid() {
  return (
    <section className="container-tix py-16">
      <SectionHeading
        eyebrow={ixOperationsCopy.eyebrow}
        title={ixOperationsCopy.title}
        description={ixOperationsCopy.description}
      />

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ixpLocations.map((ixp) => (
          <div
            key={ixp.code}
            className="rounded-xl2 border border-surface-border p-5 transition-colors hover:border-brand-blue"
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-ink-400">
              {ixp.city}
            </span>
            <h3 className="mt-1 text-sm font-bold text-navy-900">{ixp.name}</h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-600">
              {ixp.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
              Learn more →
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
