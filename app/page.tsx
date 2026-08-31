import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Hero from "@/components/home/Hero";
import StatsBanner from "@/components/home/StatsBanner";
import Projects from "@/components/home/Projects";
import PeersGrid from "@/components/home/PeersGrid";

export const metadata: Metadata = buildMetadata({
  title: "TIX - Tanzania Internet eXchange | Keep Tanzania's Traffic In Tanzania",
  description:
    "TIX is Tanzania's neutral, independent internet exchange point (IXP), connecting 37+ networks across 6 locations for faster, cheaper local internet traffic exchange.",
  path: "/",
  keywords: [
    "Tanzania Internet Exchange",
    "TIX Dar es Salaam",
    "internet peering Tanzania",
    "IXP East Africa",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBanner />
      <Projects />
      <PeersGrid />
    </>
  );
}
