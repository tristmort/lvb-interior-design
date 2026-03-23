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
  const [textVisible, setTextVisible] = useState(true);
  const [displayedText, setDisplayedText] = useState(0);

  const advance = useCallback(() => {
    // Fade text out first
    setTextVisible(false);

    // Start image crossfade slightly after
    setTimeout(() => {
      setTransitioning(true);
      const nextIndex = (current + 1) % heroSlides.length;
      setNext(nextIndex);

      // Swap text content while it's hidden
      setTimeout(() => {
        setDisplayedText(nextIndex);
        setTextVisible(true);
      }, 600);

      // Complete image crossfade
      setTimeout(() => {
        setCurrent(nextIndex);
        setTransitioning(false);
      }, 1500);
    }, 300);
  }, [current]);

  useEffect(() => {
    const timer = setInterval(advance, 4000);
    return () => clearInterval(timer);
  }, [advance]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-charcoal">
      {/* Current slide — NO ken-burns, static photo */}
      <div
        className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
          transitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        <Image
          src={heroSlides[current].image}
          alt={heroSlides[current].title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Next slide */}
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

      {/* Burger menu — top-left, offset diagonally */}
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

      {/* Contact icons — top-right, offset diagonally */}
      <div className="absolute top-10 right-8 md:top-12 md:right-12 z-20 flex items-center gap-5">
        <a href="#studio" className="group" aria-label="About">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/40 group-hover:text-white transition-colors duration-300">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </a>
        <a href="tel:+27615295265" className="group" aria-label="Call">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/40 group-hover:text-white transition-colors duration-300">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>
        <a href="mailto:hello@lvbdesign.co.za" className="group" aria-label="Email">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/40 group-hover:text-white transition-colors duration-300">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </a>
      </div>

      {/* Floating center content — always present, text smoothly swaps */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-6">
        {/* Subtitle */}
        <p
          className={`font-[family-name:var(--font-inter)] text-[9px] md:text-[10px] tracking-[0.45em] uppercase text-white/50 mb-3 transition-opacity duration-500 ease-in-out ${
            textVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {heroSlides[displayedText].subtitle}
        </p>

        {/* Big italic heading */}
        <h2
          className={`font-[family-name:var(--font-cormorant)] text-4xl md:text-6xl lg:text-7xl italic font-light text-white tracking-[0.04em] leading-[1.1] transition-opacity duration-500 ease-in-out ${
            textVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {heroSlides[displayedText].heading}
        </h2>

        {/* View Projects — always visible */}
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
                setTextVisible(false);
                setTimeout(() => {
                  setTransitioning(true);
                  setNext(index);
                  setTimeout(() => { setDisplayedText(index); setTextVisible(true); }, 600);
                  setTimeout(() => { setCurrent(index); setTransitioning(false); }, 1500);
                }, 300);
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
