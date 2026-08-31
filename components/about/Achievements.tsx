import { achievements } from "@/content/timeline";

export default function Achievements() {
  return (
    <section className="container-tix pb-16">
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-brand-blue to-navy-900 p-8 md:p-12 shadow-xl">
        <h2 className="text-center text-2xl font-extrabold text-white md:text-3xl tracking-tight">
          Key Achievements
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {achievements.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-white/95 p-6 shadow-md transition-all duration-300 hover:bg-white hover:scale-[1.02]"
            >
              <h3 className="text-base font-bold text-brand-blue">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}