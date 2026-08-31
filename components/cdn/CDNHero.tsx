import Link from "next/link";
import { cdnHeroCopy } from "@/content/cdn";

export default function CDNHero() {
  return (
    <section className="container-tix grid grid-cols-1 gap-10 py-14 md:grid-cols-2 md:items-center">
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-extrabold leading-tight text-navy-900 md:text-5xl">
          Bringing <span className="text-brand-blue">Content</span>
          <br />
          Closer to Users
        </h1>
        <p className="max-w-md text-ink-600 leading-relaxed">
          {cdnHeroCopy.description}
        </p>
        <Link
          href="#partners"
          className="w-fit text-sm font-semibold text-brand-blue hover:underline"
        >
          Explore our CDN partners →
        </Link>
      </div>

      <div className="relative flex items-center justify-center">
        <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-dashed border-brand-blue/30">
          <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-navy-800 to-brand-blue">
            <span className="text-xs font-semibold text-white/80">TIX Fabric</span>
          </div>
          {[0, 90, 180, 270].map((deg) => (
            <span
              key={deg}
              className="absolute h-2.5 w-2.5 rounded-full bg-brand-blue"
              style={{
                top: `${50 + 46 * Math.sin((deg * Math.PI) / 180)}%`,
                left: `${50 + 46 * Math.cos((deg * Math.PI) / 180)}%`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
