"use client";

import React, { useState } from 'react';
import SectionHeading from "@/components/ui/SectionHeading";
import { connectedPeers, Peer } from "@/content/partners";

function LogoCard({ peer }: { peer: Peer }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="border border-surface-border rounded-2xl bg-brand-blue h-[75px] w-[140px] md:w-full flex flex-shrink-0 items-center justify-center p-2.5 cursor-default select-none shadow-sm transition-transform duration-300 hover:scale-[1.03]">
      <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
        {hasError || !peer.src ? (
          <span className="text-[10px] text-white font-bold text-center uppercase tracking-wider px-1">
            {peer.name}
          </span>
        ) : (
          <img
            src={peer.src}
            alt={`${peer.name} logo`}
            onError={() => setHasError(true)}
            className={`max-w-[85%] max-h-[78%] w-auto h-auto object-contain filter brightness-0 invert opacity-100 transform-gpu ${
              peer.opticalScale || 'scale-100'
            } ${peer.extraBright ? 'extra-bright' : ''}`}
          />
        )}
      </div>
    </div>
  );
}

export default function PeersGrid() {
  const midPoint = Math.ceil(connectedPeers.length / 2);
  const row1 = connectedPeers.slice(0, midPoint);
  const row2 = connectedPeers.slice(midPoint);

  return (
    <section id="peers" className="container-tix py-16 overflow-hidden">
      <div className="w-full flex flex-col gap-8">
        
        <SectionHeading
          eyebrow="Who's Connected"
          title="Our Peers"
          description="Organizations representing the forefront of internet service provision, working collaboratively to enhance connectivity, foster innovation, and support one another in delivering reliable services across Tanzania."
          descriptionClassName="max-w-none w-full text-base sm:text-lg"
        />

        {/* 1. MOBILE ONLY VIEW: Compact Infinite Slider without outer background */}
        <div className="md:hidden flex flex-col gap-4 w-full overflow-hidden py-2 relative">
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <div className="flex gap-4 w-max animate-marquee-left">
            {[...row1, ...row1].map((peer, index) => (
              <LogoCard key={`r1-${peer.name}-${index}`} peer={peer} />
            ))}
          </div>

          <div className="flex gap-4 w-max animate-marquee-right">
            {[...row2, ...row2].map((peer, index) => (
              <LogoCard key={`r2-${peer.name}-${index}`} peer={peer} />
            ))}
          </div>
        </div>

        <div className="hidden md:grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4 w-full">
          {connectedPeers.map((peer, index) => (
            <LogoCard key={`grid-${peer.name}-${index}`} peer={peer} />
          ))}
        </div>

      </div>

      {/* Marquee Animations & Brightness Utilities */}
      <style>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marqueeLeft 35s linear infinite;
        }
        .animate-marquee-right {
          animation: marqueeRight 35s linear infinite;
        }
        .extra-bright {
          filter: brightness(0) invert(1) contrast(1.25) drop-shadow(0 0 1px rgba(255, 255, 255, 0.8)) !important;
        }
      `}</style>
    </section>
  );
}