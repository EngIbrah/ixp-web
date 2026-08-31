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

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ixpLocations.map((ixp) => (
          <div
            key={ixp.code}
            className="flex flex-col justify-between rounded-2xl border border-brand-blue bg-white p-6 shadow-sm"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-ink-400">
                {ixp.city}
              </span>
              <h3 className="mt-1.5 text-base font-extrabold text-navy-900">
                {ixp.name}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-ink-600">
                {ixp.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-surface-border">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue">
                Request peering information →
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}