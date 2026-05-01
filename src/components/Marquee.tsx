"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const items = [
  "AI-AUTOMATION",
  "WEB DEVELOPMENT",
  "MOBILE APPS",
  "3D EXPERIENCES",
  "UX/UI DESIGN",
  "MVP IN 7 DAYS",
  "CHATBOTS",
  "CONTENT FACTORY",
];

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalWidth = track.scrollWidth / 2;

    gsap.to(track, {
      x: -totalWidth,
      duration: 30,
      ease: "none",
      repeat: -1,
    });
  }, []);

  return (
    <div className="relative py-8 overflow-hidden border-y border-white/5">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

      <div ref={trackRef} className="flex items-center gap-8 whitespace-nowrap w-max">
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-sm font-mono tracking-[0.4em] text-gray-600 uppercase">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a55c]/40 flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
