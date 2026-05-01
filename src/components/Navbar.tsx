"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#c9a55c] to-[#8a7039] flex items-center justify-center font-bold text-black text-lg tracking-tighter">
            E
          </div>
          <span className="text-xl font-bold tracking-wider">
            ELITE<span className="text-[#c9a55c]">.DEV</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm tracking-widest uppercase text-gray-400">
          <a href="#services" className="hover:text-[#c9a55c] transition-colors duration-300">
            Services
          </a>
          <a href="#cta" className="hover:text-[#c9a55c] transition-colors duration-300">
            Contact
          </a>
          <a
            href="#cta"
            className="px-6 py-2.5 border border-[#c9a55c]/40 text-[#c9a55c] rounded-full hover:bg-[#c9a55c] hover:text-black transition-all duration-300 tracking-wider"
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}
