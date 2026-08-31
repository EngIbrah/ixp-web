import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="container-tix grid grid-cols-1 items-start gap-12 py-12 lg:grid-cols-12 lg:items-start lg:py-16">
      {/* Left Column: Text & CTA (Takes 7 of 12 columns) */}
      <div className="flex flex-col gap-6 lg:col-span-7">
        <h1 className="text-4xl font-extrabold leading-tight text-navy-900 sm:text-5xl lg:text-6xl">
          Keep <span className="text-brand-blue">Tanzania&apos;s</span>
          <br />
          Traffic In <span className="bg-gradient-to-r from-brand-blue to-brand-green bg-clip-text text-transparent">Tanzania.</span>
        </h1>

        <p className="text-lg text-ink-600 leading-relaxed max-w-xl">
          TIX is the neutral, independent internet exchange point that lets
          Tanzanian networks exchange traffic directly — faster local
          access, lower costs, no unnecessary trip overseas.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button href="/contact" className="w-fit">
            Become a Peer
          </Button>
          <a
            href="#about"
            className="inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-light"
          >
            Learn More &darr;
          </a>
        </div>

        {/* Quick Trust Metrics Bar replacing images */}
        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-surface-border mt-2">
          <div>
            <p className="text-2xl font-extrabold text-navy-900">2003</p>
            <p className="text-xs text-ink-600 font-medium">Established Year</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-brand-blue">6</p>
            <p className="text-xs text-ink-600 font-medium">Strategic Nodes</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-brand-green">100%</p>
            <p className="text-xs text-ink-600 font-medium">Neutral IXP</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center lg:col-span-5 lg:justify-end">
        <div className="relative w-full max-w-lg overflow-hidden rounded-xl2 border-2 border-brand-blue bg-navy-950 shadow-2xl shadow-brand-blue/10">
          <video
            src="/shorts.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="aspect-square w-full object-cover opacity-95 transition-transform duration-700 hover:scale-105"
          />

          {/* Floating Top Badge: Network Status */}
          <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-surface-light/95 px-3.5 py-2 text-xs font-semibold text-navy-900 shadow-md backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-brand-green animate-pulse" />
            <span>Network Live</span>
          </div>

          {/* Floating Bottom Badge: Direct Peering */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-xl bg-white/95 px-4 py-2.5 text-xs font-semibold text-navy-900 shadow-lg backdrop-blur-md border border-surface-border">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <p className="text-navy-900 font-bold">Direct Local Peering</p>
              <p className="text-[10px] text-ink-600 font-normal">Zero Overseas Transit</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}