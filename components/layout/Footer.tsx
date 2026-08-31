import Link from "next/link";
import { siteConfig, footerUsefulLinks, footerProjectLinks } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white/80">
      <div className="container-tix grid grid-cols-2 gap-10 py-14 md:grid-cols-5">
        <div className="col-span-2">
          <span className="text-xl font-extrabold text-white">TIX</span>
          <div className="mt-4 space-y-1 text-sm">
            <p className="font-semibold text-white/90">{siteConfig.address.org}</p>
            <p>{siteConfig.address.line1}</p>
            <p>{siteConfig.address.line2}</p>
          </div>
          <div className="mt-4 inline-block rounded-full border border-white/20 px-4 py-2 text-xs">
            {siteConfig.email}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">Useful Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {footerUsefulLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">Our Projects</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {footerProjectLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">Follow Us</h3>
          <div className="mt-4 flex gap-3">
            {["Facebook", "Twitter", "LinkedIn"].map((platform) => (
              <a
                key={platform}
                href="#"
                aria-label={platform}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-xs hover:bg-white/10"
              >
                {platform[0]}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} TIX. All Rights Reserved.
      </div>
    </footer>
  );
}
