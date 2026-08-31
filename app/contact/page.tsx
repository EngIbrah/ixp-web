import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import PeeringForm from "@/components/ui/PeeringForm";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  title: "Become a Peer — Join TIX",
  description:
    "Peering at TIX is free — no cross-connect, membership, or port fees. Request to connect your network to Tanzania's internet exchange today.",
  path: "/contact",
  keywords: ["become a peer TIX", "join TIX", "peering Tanzania", "TIX membership"],
});

export default function ContactPage() {
  return (
    <section className="container-tix grid grid-cols-1 gap-10 py-14 md:grid-cols-2 md:items-start">
      <div className="flex flex-col gap-4">
        <span className="inline-flex w-fit items-center rounded-full border border-surface-border px-4 py-1.5 text-xs font-semibold text-ink-600">
          Join the Exchange
        </span>
        <h1 className="text-4xl font-extrabold leading-tight text-navy-900 md:text-5xl">
          Become a <span className="text-brand-blue">Peer</span>
        </h1>
        <p className="max-w-md text-ink-600 leading-relaxed">
          Peering at TIX is completely free — no cross-connect, membership,
          or port fees. Connect your network directly with other Tanzanian
          ISPs and content providers, and start exchanging traffic locally.
        </p>

        <div className="mt-4 rounded-xl2 border border-surface-border bg-surface-light p-5">
          <h3 className="text-sm font-bold text-navy-900">Reach us directly</h3>
          <p className="mt-2 text-sm text-ink-600">{siteConfig.email}</p>
          <p className="mt-1 text-sm text-ink-600">{siteConfig.address.org}</p>
          <p className="text-sm text-ink-600">{siteConfig.address.line1}</p>
          <p className="text-sm text-ink-600">{siteConfig.address.line2}</p>
        </div>
      </div>

      <div className="rounded-xl2 border border-surface-border p-6 md:p-8">
        <h2 className="text-lg font-bold text-navy-900">Request to peer</h2>
        <p className="mt-1 text-sm text-ink-600">
          Tell us a bit about your network and we&apos;ll follow up with next steps.
        </p>
        <div className="mt-6">
          <PeeringForm />
        </div>
      </div>
    </section>
  );
}
