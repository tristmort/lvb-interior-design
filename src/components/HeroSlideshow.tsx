"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { heroSlides } from "@/data/projects";

interface Props {
  onMenuOpen: () => void;
}

export default function HeroSlideshow({ onMenuOpen }: Props) {
  const [current, setCurrent] = useState(0);
  const [next, setNext] = useState(1);
  const [transitioning, setTransitioning] = useState(false);

  const advance = useCallback(() => {
    setTransitioning(true);
    const nextIndex = (current + 1) % heroSlides.length;
    setNext(nextIndex);
    setTimeout(() => {
      setCurrent(nextIndex);
      setTransitioning(false);
    }, 1500);
  }, [current]);

  useEffect(() => {
    const timer = setInterval(advance, 4000);
    return () => clearInterval(timer);
  }, [advance]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-charcoal">
      {/* Current slide */}
      <div
        className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
          transitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="ken-burns h-full w-full">
          <Image
            src={heroSlides[current].image}
            alt={heroSlides[current].title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
      </div>

      {/* Next slide (fades in underneath) */}
      <div
        className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
          transitioning ? "opacity-100" : "opacity-0"
        }`}
      >
        <Image
          src={heroSlides[next].image}
          alt={heroSlides[next].title}
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/50" />

      {/* Burger menu — pushed down-right diagonally */}
      <div className="absolute top-10 left-8 md:top-12 md:left-12 z-20">
        <button
          onClick={onMenuOpen}
          onMouseEnter={onMenuOpen}
          className="group flex flex-col gap-[5px] cursor-pointer p-3 -m-3"
          aria-label="Open menu"
        >
          <span className="block w-6 h-[0.5px] bg-white/50 group-hover:bg-white group-hover:w-7 transition-all duration-300" />
          <span className="block w-4 h-[0.5px] bg-white/50 group-hover:bg-white group-hover:w-7 transition-all duration-300" />
          <span className="block w-5 h-[0.5px] bg-white/50 group-hover:bg-white group-hover:w-7 transition-all duration-300" />
        </button>
      </div>

      {/* Contact icons — pushed down-left diagonally */}
      <div className="absolute top-10 right-8 md:top-12 md:right-12 z-20 flex items-center gap-5">
        {/* Person icon */}
        <a href="#studio" className="group" aria-label="About">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/40 group-hover:text-white transition-colors duration-300">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </a>

        {/* Phone icon */}
        <a href="tel:+27615295265" className="group" aria-label="Call">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/40 group-hover:text-white transition-colors duration-300">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>

        {/* Email icon */}
        <a href="mailto:hello@lvbdesign.co.za" className="group" aria-label="Email">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/40 group-hover:text-white transition-colors duration-300">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </a>
      </div>

      {/* Center logo — top middle */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20">
        <Image
          src="/LVBint_website_assets/2.png"
          alt="LVB Interior Design"
          width={44}
          height={55}
          className="brightness-0 invert drop-shadow-lg opacity-85"
          priority
        />
      </div>

      {/* Large centered hero content — logo + editorial heading */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-6">
        {/* Logo above heading */}
        <Image
          src="/LVBint_website_assets/2.png"
          alt="LVB Interior Design"
          width={100}
          height={125}
          className="brightness-0 invert drop-shadow-2xl opacity-85 md:w-[120px] md:h-auto mb-8"
          priority
        />

        {/* Small caps subtitle */}
        <p
          className={`font-[family-name:var(--font-inter)] text-[9px] md:text-[10px] tracking-[0.45em] uppercase text-white/50 mb-3 transition-opacity duration-[1200ms] ${
            transitioning ? "opacity-0" : "opacity-100"
          }`}
        >
          {heroSlides[current].subtitle}
        </p>

        {/* Big italic editorial heading */}
        <h2
          className={`font-[family-name:var(--font-cormorant)] text-4xl md:text-6xl lg:text-7xl italic font-light text-white tracking-[0.04em] leading-[1.1] transition-opacity duration-[1200ms] ${
            transitioning ? "opacity-0" : "opacity-100"
          }`}
        >
          {heroSlides[current].heading}
        </h2>

        {/* View Projects button */}
        <a
          href="#projects"
          className="pointer-events-auto mt-8 font-[family-name:var(--font-inter)] text-[8px] md:text-[9px] tracking-[0.35em] uppercase text-white/50 border border-white/20 px-8 py-2.5 hover:bg-white/10 hover:text-white/80 hover:border-white/40 transition-all duration-300"
        >
          View Projects
        </a>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (index !== current) {
                setTransitioning(true);
                setNext(index);
                setTimeout(() => {
                  setCurrent(index);
                  setTransitioning(false);
                }, 1500);
              }
            }}
            className={`h-[1px] transition-all duration-700 ${
              index === current ? "w-8 bg-white/70" : "w-4 bg-white/15"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
