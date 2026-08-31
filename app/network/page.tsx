import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import AboutHero from "@/components/about/AboutHero";
import IXPMap from "@/components/network/IXPMap";
import OperationsGrid from "@/components/network/OperationsGrid";
import PartnersGrid from "@/components/network/PartnersGrid";

export const metadata: Metadata = buildMetadata({
  title: "Network & Statistics - TIX IXP Locations Across Tanzania",
  description:
    "Explore TIX's Internet Exchange Points across Tanzania - Dar es Salaam, Arusha, Dodoma, Zanzibar, Mwanza and Mbeya — plus our strategic, connectivity and co-location partners.",
  path: "/network",
  keywords: ["TIX locations", "IXP Tanzania regions", "TISPA IXP", "internet exchange map"],
});

export default function NetworkPage() {
  return (
    <>
      <AboutHero badgeValue="6" badgeLabel="Locations" />
      <IXPMap />
      <OperationsGrid />
      <PartnersGrid />
    </>
  );
}
