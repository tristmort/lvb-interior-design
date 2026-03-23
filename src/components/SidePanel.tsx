"use client";

import Image from "next/image";
import { menuCategories } from "@/data/projects";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function SidePanel({ open, onClose }: Props) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`side-panel-overlay ${open ? "open" : ""}`}
        onClick={onClose}
      />

      {/* Panel */}
      <aside
        className={`side-panel ${open ? "open" : ""}`}
        onMouseLeave={onClose}
      >
        <div className="h-full flex flex-col items-center justify-center px-10 py-10 text-center">
          {/* Close button — top right */}
          <button
            onClick={onClose}
            className="absolute top-8 right-8 group"
            aria-label="Close menu"
          >
            <div className="relative w-5 h-5">
              <span className="absolute top-1/2 left-0 w-full h-[0.5px] bg-foreground/30 rotate-45 group-hover:bg-foreground transition-colors duration-300" />
              <span className="absolute top-1/2 left-0 w-full h-[0.5px] bg-foreground/30 -rotate-45 group-hover:bg-foreground transition-colors duration-300" />
            </div>
          </button>

          {/* Logo */}
          <div className="mb-14">
            <Image
              src="/LVBint_website_assets/2.png"
              alt="LVB Interior Design"
              width={75}
              height={94}
              className="opacity-70"
            />
          </div>

          {/* Menu items — centered, no dividers, hover bold */}
          <nav className="flex flex-col items-center gap-5">
            {menuCategories.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={onClose}
                className="font-[family-name:var(--font-cormorant)] text-[22px] font-light tracking-[0.12em] text-foreground/35 hover:text-foreground hover:font-normal transition-all duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Bottom tagline */}
          <div className="mt-auto">
            <div className="w-[30px] h-[1px] bg-gold/40 mx-auto mb-3" />
            <p className="font-[family-name:var(--font-inter)] text-[8px] tracking-[0.3em] uppercase text-muted/40">
              Curated Spaces
            </p>
            <p className="font-[family-name:var(--font-inter)] text-[8px] tracking-[0.3em] uppercase text-muted/40">
              Intentional Living
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
