export default function Footer() {
  return (
    <footer id="contact" className="bg-charcoal text-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h2 className="font-[family-name:var(--font-cormorant)] text-lg font-light tracking-[0.3em] uppercase text-white/70 mb-1">LVB</h2>
            <p className="font-[family-name:var(--font-inter)] text-[7px] tracking-[0.3em] uppercase text-white/20 mb-4">Interior Design</p>
            <p className="font-[family-name:var(--font-inter)] text-[10px] text-white/25 font-light leading-5">Curated spaces, intentional living.</p>
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-inter)] text-[8px] tracking-[0.3em] uppercase text-white/15 mb-4">Explore</h3>
            {["Projects", "Products", "Styles", "Interior", "Exterior"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="block font-[family-name:var(--font-inter)] text-[10px] text-white/35 font-light hover:text-white/70 transition-colors mb-2">{item}</a>
            ))}
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-inter)] text-[8px] tracking-[0.3em] uppercase text-white/15 mb-4">Contact</h3>
            <a href="tel:+27615295265" className="block font-[family-name:var(--font-inter)] text-[10px] text-white/35 font-light hover:text-white/70 transition-colors mb-2">+27 61 529 5265</a>
            <a href="mailto:hello@lvbdesign.co.za" className="block font-[family-name:var(--font-inter)] text-[10px] text-white/35 font-light hover:text-white/70 transition-colors mb-2">hello@lvbdesign.co.za</a>
            <p className="font-[family-name:var(--font-inter)] text-[10px] text-white/20 font-light mt-1">South Africa</p>
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-inter)] text-[8px] tracking-[0.3em] uppercase text-white/15 mb-4">Follow</h3>
            {["Instagram", "Pinterest", "LinkedIn"].map((s) => (
              <a key={s} href="#" className="block font-[family-name:var(--font-inter)] text-[10px] text-white/35 font-light hover:text-white/70 transition-colors mb-2">{s}</a>
            ))}
          </div>
        </div>
        <div className="mt-12 pt-5 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="font-[family-name:var(--font-inter)] text-[7px] tracking-[0.15em] text-white/12">&copy; {new Date().getFullYear()} LVB Interior Design</p>
          <p className="font-[family-name:var(--font-inter)] text-[7px] tracking-[0.15em] text-white/12">Curated Spaces &middot; Intentional Living</p>
        </div>
      </div>
    </footer>
  );
}
