import Image from "next/image";

export default function FounderSection() {
  return (
    <section id="studio">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="img-zoom relative h-[55vh] md:h-auto md:min-h-[75vh]">
          <Image
            src="/LVBint_website_assets/13.jpg"
            alt="Lize van Bylevelt"
            fill
            className="object-cover object-top"
            sizes="50vw"
          />
        </div>
        <div className="flex items-center justify-center bg-white p-10 md:p-16">
          <div className="max-w-sm">
            <div className="gold-line mb-4" />
            <p className="font-[family-name:var(--font-inter)] text-[8px] tracking-[0.4em] uppercase text-muted mb-3">
              The Studio
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-light tracking-[0.03em] leading-tight mb-1">
              Lize van Bylevelt
            </h2>
            <p className="font-[family-name:var(--font-inter)] text-[8px] tracking-[0.3em] uppercase text-gold mb-6">
              Founder & Head Designer
            </p>
            <p className="font-[family-name:var(--font-inter)] text-[11px] leading-6 text-muted font-light">
              With a refined eye for material, texture, and proportion, Lize
              creates environments that balance sophistication with warmth.
              Every project begins with deep listening — understanding not
              just how a space should look, but how it should feel.
            </p>
            <div className="mt-6 pt-6 border-t border-border/40">
              <a
                href="tel:+27615295265"
                className="font-[family-name:var(--font-inter)] text-[10px] text-muted hover:text-foreground transition-colors"
              >
                +27 61 529 5265
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Logo banner */}
      <div className="bg-stone-bg py-16 md:py-24 flex flex-col items-center">
        <Image
          src="/LVBint_website_assets/2.png"
          alt="LVB"
          width={120}
          height={150}
          className="opacity-50"
        />
        <p className="mt-5 font-[family-name:var(--font-inter)] text-[8px] tracking-[0.5em] uppercase text-muted/40">
          Curated Spaces &middot; Intentional Living
        </p>
      </div>
    </section>
  );
}
