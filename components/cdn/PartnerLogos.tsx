import SectionHeading from "@/components/ui/SectionHeading";
import { cdnPartners } from "@/content/partners";

export default function PartnerLogos() {
  return (
    <section id="partners" className="container-tix py-10">
      <SectionHeading
        title="Content Delivery Partners"
        description="Collaborations that ensure faster, more efficient access to digital content for TIX members, enhancing user experiences nationwide and improving accessibility for millions of Tanzanian users."
      />

      <div className="mt-8 grid grid-cols-2 gap-3 rounded-xl2 bg-navy-900 p-6 sm:grid-cols-3 md:grid-cols-5">
        {cdnPartners.map((partner, i) => (
          <div
            key={partner.name}
            className={`flex h-16 items-center justify-center rounded-lg px-3 text-center text-xs font-bold ${
              i === 1 ? "bg-white text-navy-900" : "bg-white/10 text-white"
            }`}
          >
            {partner.name}
          </div>
        ))}
      </div>
    </section>
  );
}
