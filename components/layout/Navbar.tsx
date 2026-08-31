"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { mainNav } from "@/content/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy-900 border-b border-white/10 shadow-md">
      <nav className="container-tix flex h-20 items-center justify-between">
        
        <Link href="/" className="flex items-center gap-3 group">
          
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-extrabold tracking-wide text-white group-hover:text-brand-blue transition-colors">
              TIX
            </span>
            <span className="text-[10px] uppercase tracking-widest text-white/60 font-medium">
              Tanzania Internet eXchange
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-1.5 md:flex">
          {mainNav.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-brand-blue text-white shadow-sm"
                    : "text-white/80 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="ml-3 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-brand-green hover:text-white transition-all duration-200 shadow-sm"
          >
            Become a Peer
          </Link>
        </div>

        {/* Mobile Menu Button (Animated hamburger to close icon) */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl bg-white/5 border border-white/10 text-white md:hidden hover:bg-white/10 transition-colors"
        >
          <span
            className={`h-0.5 w-5 bg-white transition-transform duration-300 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-white transition-opacity duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-white transition-transform duration-300 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="border-t border-white/10 bg-navy-900 md:hidden animate-in slide-in-from-top-2 duration-200">
          <div className="container-tix flex flex-col gap-2 py-6">
            {mainNav.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-brand-blue text-white"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-xl bg-white px-4 py-3 text-center text-sm font-bold text-navy-900 shadow-md hover:bg-brand-green hover:text-white transition-colors"
            >
              Become a Peer
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}