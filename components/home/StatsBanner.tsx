import { heroStats, facilitationCopy } from "@/content/stats";

export default function StatsBanner() {
  return (
    <section className="container-tix my-12">
      <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-8 shadow-2xl shadow-brand-blue/15 md:p-12">
        
        <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-brand-blueLight/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 h-64 w-64 rounded-full bg-brand-green/20 blur-3xl pointer-events-none" />

        <div className="relative grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-8">
          
          <div className="flex flex-col justify-between rounded-2xl bg-white/95 p-8 shadow-xl backdrop-blur-md lg:col-span-5 border border-white/40">
            <div>
              
              <h3 className="text-2xl font-extrabold tracking-tight text-navy-900 md:text-3xl leading-snug">
                {facilitationCopy.title}
              </h3>
            </div>
            
            <p className="mt-4 text-base leading-relaxed text-ink-600">
              {facilitationCopy.description}
            </p>

            <div className="mt-6 pt-4 border-t border-surface-border flex items-center gap-2 text-xs font-semibold text-brand-blue">
              <span>Trusted by local and international networks</span>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:col-span-7">
            {heroStats.map((stat, index) => (
              <div
                key={stat.label}
                className="group relative flex flex-col justify-center overflow-hidden rounded-2xl bg-white/95 p-8 text-center shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:bg-white border border-white/40"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-blue to-brand-green opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="text-4xl font-black tracking-tight text-navy-900 md:text-5xl lg:text-6xl bg-gradient-to-br from-navy-900 to-brand-blue bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="mt-2 text-sm font-semibold uppercase tracking-wider text-ink-600">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}