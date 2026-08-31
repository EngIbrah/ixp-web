import SectionHeading from "@/components/ui/SectionHeading";
import { ourIXPsList } from "@/content/ixps";

export default function IXPMap() {
  return (
    <section className="container-tix py-10">
      <SectionHeading
        title="Our IXP"
        description="Organizations representing the forefront of internet service provision, working collaboratively to enhance connectivity, foster innovation, and support one another in delivering reliable services across Tanzania."
      />

      <div className="mt-8 grid grid-cols-1 gap-0 overflow-hidden rounded-xl2 border border-surface-border md:grid-cols-[1fr_280px]">
        <div className="relative flex min-h-[320px] items-center justify-center bg-surface-light p-6">
          <svg viewBox="0 0 300 260" className="h-full w-full max-w-md text-brand-blue/30" fill="none">
            <path
              d="M60 30 L220 20 L260 90 L240 150 L260 200 L200 240 L120 250 L70 220 L40 170 L60 120 L20 90 Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            {[
              [150, 60],
              [90, 100],
              [190, 110],
              [140, 150],
              [80, 190],
              [200, 190],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="5" className="fill-navy-900" />
            ))}
            {/* connecting lines to illustrate the fabric */}
            <g stroke="#0F1B52" strokeWidth="0.75" opacity={0.5}>
              <line x1="150" y1="60" x2="90" y2="100" />
              <line x1="150" y1="60" x2="190" y2="110" />
              <line x1="90" y1="100" x2="140" y2="150" />
              <line x1="190" y1="110" x2="140" y2="150" />
              <line x1="140" y1="150" x2="80" y2="190" />
              <line x1="140" y1="150" x2="200" y2="190" />
            </g>
          </svg>
        </div>

        <div className="bg-surface-light p-6">
          <h3 className="text-sm font-bold text-navy-900">Our IXPs</h3>
          <ul className="mt-4 space-y-3">
            {ourIXPsList.map((name) => (
              <li key={name} className="flex items-center gap-2 text-sm text-ink-600">
                <span className="h-2 w-2 rounded-full bg-navy-900" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
