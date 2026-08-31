import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import CDNHero from "@/components/cdn/CDNHero";
import PartnerLogos from "@/components/cdn/PartnerLogos";
import BenefitsGrid from "@/components/cdn/BenefitsGrid";

export const metadata: Metadata = buildMetadata({
  title: "Content Delivery Partners — CDNs at TIX",
  description:
    "TIX hosts leading Content Delivery Networks including Google GGC, Akamai, CDN77 and more — bringing digital content closer to Tanzanian users for faster, more efficient access.",
  path: "/content-delivery",
  keywords: ["CDN Tanzania", "content delivery network TIX", "Akamai Tanzania", "Google cache Tanzania"],
});

export default function ContentDeliveryPage() {
  return (
    <>
      <CDNHero />
      <PartnerLogos />
      <BenefitsGrid />
    </>
  );
}
