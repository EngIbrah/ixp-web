type AboutHeroProps = {
  badgeValue: string;
  badgeLabel: string;
};

export default function AboutHero({ badgeValue, badgeLabel }: AboutHeroProps) {
  return (
    <section className="container-tix grid grid-cols-1 gap-12 py-16 md:grid-cols-2 md:items-center">
      
      {/* Left Column: Title & Full-Width Description */}
      <div className="flex flex-col justify-center gap-4 w-full">
        <h1 className="text-4xl font-extrabold leading-tight text-navy-900 md:text-5xl">
          Connected Peers <br />
          at <span className="text-brand-green">TIX</span>
        </h1>
        <p className="w-full text-ink-600 leading-relaxed text-base">
          TIX has the following peers connected to the Exchange. If your ISP is not listed here, they are not connected to the Internet Exchange. That means any information or emails or webpages to your friends, customers, providers or neighbors with an ISP mentioned above, will probably be sent through Europe.
        </p>
      </div>

      {/* Right Column: Image Grid with Floating Badge */}
      <div className="relative flex items-center justify-center pt-6 md:pt-0">
        
        {/* Floating Badge */}
        <div className="absolute -top-3 left-4 md:left-2 flex flex-col items-center justify-center rounded-full bg-white px-3.5 py-2.5 text-center shadow-lg border border-surface-border z-20">
          <span className="text-base font-extrabold text-brand-blue leading-none">{badgeValue}</span>
          <span className="text-[9px] font-bold uppercase tracking-wider text-ink-600 mt-0.5">
            {badgeLabel}
          </span>
        </div>

        {/* Image Grid Container */}
        <div className="grid grid-cols-2 gap-4 w-full">
          
          {/* Main Taller Left Image */}
          <div className="col-span-1 h-[320px] md:h-[360px] overflow-hidden rounded-2xl shadow-md border border-white/10">
            <img
              src="/assets/about-hero.png"
              alt="Tanzania network map visualization"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right Column with Two Stacked Images */}
          <div className="col-span-1 flex flex-col gap-4 h-[320px] md:h-[360px]">
            <div className="flex-1 overflow-hidden rounded-2xl shadow-sm border border-white/10">
              <img
                src="/assets/about-hero.png"
                alt="Tanzania network map thumbnail"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex-1 overflow-hidden rounded-2xl shadow-sm border border-white/10">
              <img
                src="/assets/about-hero.png"
                alt="Tanzania network map thumbnail"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}