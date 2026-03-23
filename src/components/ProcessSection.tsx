export default function ProcessSection() {
  const steps = [
    "Project Briefing & Alignment",
    "Design Development",
    "Specification & Pricing",
    "Procurement & Production",
    "Installation & Quality Control",
    "Final Handover & Sign-Off",
  ];

  return (
    <section className="bg-stone-bg">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="text-center mb-14">
          <div className="w-[40px] h-[1px] bg-gold mx-auto mb-4" />
          <p className="font-[family-name:var(--font-inter)] text-[8px] tracking-[0.4em] uppercase text-muted mb-2">
            How We Work
          </p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-light tracking-[0.03em]">
            Our Process
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          {steps.map((step, i) => (
            <div
              key={i}
              className="p-7 border border-border/25 hover:bg-white/40 transition-colors duration-300 group"
            >
              <span className="font-[family-name:var(--font-cormorant)] text-2xl font-light text-gold/35 group-hover:text-gold transition-colors duration-300">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.12em] uppercase font-light text-foreground mt-3">
                {step}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
