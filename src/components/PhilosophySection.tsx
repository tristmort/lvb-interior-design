import Image from "next/image";

export default function PhilosophySection() {
  return (
    <section className="relative w-full h-[75vh] md:h-screen overflow-hidden">
      <Image
        src="/LVBint_website_assets/4.jpg"
        alt="LVB Design Philosophy"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-lg px-8 md:px-16">
          <div className="w-[40px] h-[1px] bg-gold/50 mb-5" />
          <p className="font-[family-name:var(--font-inter)] text-[8px] tracking-[0.4em] uppercase text-white/35 mb-4">
            Philosophy
          </p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-5xl font-light text-white tracking-[0.03em] leading-tight mb-6">
            Curated Spaces,
            <br />
            Intentional Living
          </h2>
          <p className="font-[family-name:var(--font-inter)] text-[11px] md:text-[12px] text-white/50 font-light leading-7 max-w-sm">
            At LVB Design, we create curated residential and commercial spaces
            guided by intention, balance and alignment. Our work supports the
            way our clients move, live and work — creating environments that
            feel grounded, cohesive and enduring.
          </p>
        </div>
      </div>
    </section>
  );
}
