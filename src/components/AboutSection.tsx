import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#f8f7f5]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80&auto=format"
              alt="LVB Design Studio"
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>

          {/* Content */}
          <div className="max-w-lg">
            <p className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.4em] uppercase text-muted mb-4">
              The Studio
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-5xl font-light tracking-[0.05em] leading-tight mb-8">
              Where Vision
              <br />
              Meets Craft
            </h2>
            <div className="space-y-5 font-[family-name:var(--font-inter)] text-sm leading-7 text-muted font-light">
              <p>
                LVB Design Studio creates timeless interiors that reflect the
                unique character of each client. Every project begins with deep
                listening — understanding not just how a space should look, but
                how it should feel.
              </p>
              <p>
                With a refined eye for material, texture, and proportion, we
                craft environments that balance sophistication with warmth.
                From private residences to boutique hospitality, each space
                tells its own story.
              </p>
              <p>
                Based in Johannesburg, our work spans across South Africa and
                beyond, bringing a distinctly local sensibility to
                internationally inspired design.
              </p>
            </div>
            <div className="mt-10">
              <a
                href="#contact"
                className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.3em] uppercase text-foreground border border-foreground/20 px-8 py-3 hover:bg-foreground hover:text-white transition-all duration-300"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
