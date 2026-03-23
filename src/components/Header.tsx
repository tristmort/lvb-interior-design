"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/97 backdrop-blur-sm shadow-[0_1px_0_rgba(0,0,0,0.04)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-16">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Hamburger - mobile */}
          <button
            className="md:hidden flex flex-col gap-[5px] z-50"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-[0.5px] transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[2.75px] bg-foreground" : scrolled ? "bg-foreground" : "bg-white"
              }`}
            />
            <span
              className={`block w-5 h-[0.5px] transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[2.75px] bg-foreground" : scrolled ? "bg-foreground" : "bg-white"
              }`}
            />
          </button>

          {/* Left nav */}
          <nav className="hidden md:flex items-center gap-8">
            {["Projects", "Philosophy"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`nav-link font-[family-name:var(--font-inter)] text-[9px] tracking-[0.2em] uppercase font-light transition-colors duration-300 ${
                  scrolled ? "text-foreground/50 hover:text-foreground" : "text-white/50 hover:text-white"
                }`}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Center logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <a href="/">
              {scrolled ? (
                <Image
                  src="/LVBint_website_assets/2.png"
                  alt="LVB Interior Design"
                  width={40}
                  height={50}
                  className="transition-all duration-500"
                />
              ) : (
                <Image
                  src="/LVBint_website_assets/2.png"
                  alt="LVB Interior Design"
                  width={44}
                  height={55}
                  className="brightness-0 invert drop-shadow-lg transition-all duration-500"
                />
              )}
            </a>
          </div>

          {/* Right nav */}
          <nav className="hidden md:flex items-center gap-8">
            {["Process", "Studio", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`nav-link font-[family-name:var(--font-inter)] text-[9px] tracking-[0.2em] uppercase font-light transition-colors duration-300 ${
                  scrolled ? "text-foreground/50 hover:text-foreground" : "text-white/50 hover:text-white"
                }`}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-stone-bg z-40 flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <Image src="/LVBint_website_assets/2.png" alt="LVB" width={70} height={88} className="mb-10" />
        <nav className="flex flex-col items-center gap-5">
          {["Projects", "Philosophy", "Process", "Studio", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="font-[family-name:var(--font-cormorant)] text-2xl font-light tracking-[0.15em] uppercase text-foreground/60 hover:text-foreground transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
