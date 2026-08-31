import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import AboutHero from "@/components/about/AboutHero";
import NetworkServices from "@/components/about/NetworkServices";
import Timeline from "@/components/about/Timeline";
import Achievements from "@/components/about/Achievements";

export const metadata: Metadata = buildMetadata({
  title: "About TIX - Our History, Peers & Network Services",
  description:
    "Learn about TIX's 20+ year history as Tanzania's internet exchange, our connected peers, IPv6 and AS112 network services, and key milestones.",
  path: "/about",
  keywords: ["TIX history", "TIX peers", "IPv6 Tanzania", "AS112 Tanzania"],
});

export default function AboutPage() {
  return (
    <>
      <AboutHero badgeValue="20+" badgeLabel="Years" />
      <NetworkServices />
      <Timeline />
      <Achievements />
    </>
  );
}
