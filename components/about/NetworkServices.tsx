import { networkServices, ipv6Service, as112Service } from "@/content/timeline";

export default function NetworkServices() {
  return (
    <section id="network-services" className="container-tix py-12">
      <div className="rounded-3xl border border-brand-blue bg-white p-6 sm:p-8 md:p-12 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Title & Description */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-green">
              What We Give
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 md:text-4xl leading-tight">
              {networkServices.title}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-600">
              {networkServices.description}
            </p>
          </div>

          {/* Right Column: Service Cards Side-by-Side */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[ipv6Service, as112Service].map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-brand-blue bg-white p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-extrabold text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ink-600">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}