"use client";

import Image from "next/image";
import { allProjects } from "@/data/projects";

export default function ProjectFeed() {
  return (
    <section id="projects" className="w-full">
      {allProjects.map((project, i) => {
        const pattern = i % 4;

        if (pattern === 0) {
          // Full-bleed massive block
          return (
            <div key={project.id} className="img-zoom relative w-full h-[70vh] md:h-[85vh] cursor-pointer group fade-in-up" style={{ animationDelay: `${(i % 8) * 60}ms` }}>
              <Image src={project.image} alt={project.title} fill className="object-cover" sizes="100vw" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-700" />
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-14 bg-gradient-to-t from-black/50 via-black/20 to-transparent">
                <p className="font-[family-name:var(--font-inter)] text-[7px] tracking-[0.4em] uppercase text-gold mb-1.5">{project.category}</p>
                <h3 className="font-[family-name:var(--font-cormorant)] text-xl md:text-3xl font-light text-white tracking-wide">{project.title}</h3>
              </div>
            </div>
          );
        }

        if (pattern === 1) {
          // Split: image left, text right on stone
          return (
            <div key={project.id} className="grid grid-cols-1 md:grid-cols-2 fade-in-up" style={{ animationDelay: `${(i % 8) * 60}ms` }}>
              <div className="img-zoom relative aspect-[4/5] md:aspect-auto md:h-[65vh] cursor-pointer">
                <Image src={project.image} alt={project.title} fill className="object-cover" sizes="50vw" />
              </div>
              <div className="flex items-center justify-center bg-stone-bg p-10 md:p-16">
                <div className="max-w-xs">
                  <div className="gold-line mb-4" />
                  <p className="font-[family-name:var(--font-inter)] text-[7px] tracking-[0.4em] uppercase text-muted mb-2">{project.category}</p>
                  <h3 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-light tracking-wide mb-3">{project.title}</h3>
                  <a href={`#${project.id}`} className="inline-block font-[family-name:var(--font-inter)] text-[8px] tracking-[0.25em] uppercase text-foreground/50 border-b border-foreground/15 pb-0.5 hover:text-foreground hover:border-foreground/40 transition-colors duration-300">
                    View
                  </a>
                </div>
              </div>
            </div>
          );
        }

        if (pattern === 2) {
          // Split reversed: text left, image right
          return (
            <div key={project.id} className="grid grid-cols-1 md:grid-cols-2 fade-in-up" style={{ animationDelay: `${(i % 8) * 60}ms` }}>
              <div className="flex items-center justify-center bg-white p-10 md:p-16 order-2 md:order-1">
                <div className="max-w-xs">
                  <div className="gold-line mb-4" />
                  <p className="font-[family-name:var(--font-inter)] text-[7px] tracking-[0.4em] uppercase text-muted mb-2">{project.category}</p>
                  <h3 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-light tracking-wide mb-3">{project.title}</h3>
                  <a href={`#${project.id}`} className="inline-block font-[family-name:var(--font-inter)] text-[8px] tracking-[0.25em] uppercase text-foreground/50 border-b border-foreground/15 pb-0.5 hover:text-foreground hover:border-foreground/40 transition-colors duration-300">
                    View
                  </a>
                </div>
              </div>
              <div className="img-zoom relative aspect-[4/5] md:aspect-auto md:h-[65vh] cursor-pointer order-1 md:order-2">
                <Image src={project.image} alt={project.title} fill className="object-cover" sizes="50vw" />
              </div>
            </div>
          );
        }

        // pattern === 3: Two side by side (pair with next if exists)
        const nextProject = allProjects[i + 1];
        if (pattern === 3 && !nextProject) {
          return (
            <div key={project.id} className="img-zoom relative w-full h-[60vh] md:h-[75vh] cursor-pointer group fade-in-up">
              <Image src={project.image} alt={project.title} fill className="object-cover" sizes="100vw" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-700" />
              <div className="absolute bottom-0 left-0 p-8 md:p-14 bg-gradient-to-t from-black/40 to-transparent">
                <p className="font-[family-name:var(--font-inter)] text-[7px] tracking-[0.4em] uppercase text-gold mb-1">{project.category}</p>
                <h3 className="font-[family-name:var(--font-cormorant)] text-xl md:text-2xl font-light text-white tracking-wide">{project.title}</h3>
              </div>
            </div>
          );
        }

        // pattern 3 — medium full bleed
        return (
          <div key={project.id} className="img-zoom relative w-full h-[55vh] md:h-[70vh] cursor-pointer group fade-in-up" style={{ animationDelay: `${(i % 8) * 60}ms` }}>
            <Image src={project.image} alt={project.title} fill className="object-cover" sizes="100vw" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-700" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 bg-gradient-to-t from-black/40 to-transparent">
              <p className="font-[family-name:var(--font-inter)] text-[7px] tracking-[0.4em] uppercase text-gold mb-1">{project.category}</p>
              <h3 className="font-[family-name:var(--font-cormorant)] text-xl md:text-2xl font-light text-white tracking-wide">{project.title}</h3>
            </div>
          </div>
        );
      })}
    </section>
  );
}
