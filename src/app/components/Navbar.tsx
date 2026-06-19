"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-4 bg-[#050508]/80 backdrop-blur-md border-b border-[#00f2fe]/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
            Selva
          </span>
          <span className="text-xl font-bold tracking-tight text-[#00f2fe] group-hover:text-[#39ff14] transition-colors duration-300">
            .AI
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#about"
            className="text-sm font-medium text-slate-300 hover:text-[#00f2fe] transition-colors duration-200"
          >
            Identity
          </a>
          <a
            href="#experience"
            className="text-sm font-medium text-slate-300 hover:text-[#00f2fe] transition-colors duration-200"
          >
            Experience
          </a>
          <a
            href="#projects"
            className="text-sm font-medium text-slate-300 hover:text-[#00f2fe] transition-colors duration-200"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-slate-300 hover:text-[#00f2fe] transition-colors duration-200"
          >
            Contact
          </a>
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <a
            href="mailto:selvajayelango20@gmail.com"
            className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0a0a0f] border border-[#00f2fe]/40 text-[#00f2fe] hover:text-black hover:bg-[#00f2fe] hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] transition-all duration-300"
          >
            Let's Connect
          </a>
        </div>
      </div>
    </header>
  );
}
