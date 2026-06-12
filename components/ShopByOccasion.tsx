const occasions = [
  { tag: "For the Big Day", name: "Wedding", cta: "Shop Wedding", label: "WEDDING · GROOM'S EMBROIDERED CHAPPALS, HENNA/GOLD SETTING" },
  { tag: "Festive Best", name: "Eid", cta: "Shop Eid", label: "EID · FRESH FESTIVE CHAPPALS, CRESCENT & CELEBRATORY STYLING" },
  { tag: "Office & Events", name: "Formal", cta: "Shop Formal", label: "FORMAL · SLEEK POLISHED CHAPPALS WITH MUTED SHALWAR KAMEEZ" },
];

export default function ShopByOccasion() {
  return (
    <section className="py-20 bg-[#F2EBD8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-2">For Every Moment</p>
          <h2 className="font-serif text-4xl font-bold text-[#1B2D1B] mb-1">Shop by Occasion</h2>
          <div className="w-12 h-0.5 bg-[#C4963B] mx-auto mt-3"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {occasions.map((o) => (
            <div key={o.name} className="relative rounded-2xl overflow-hidden group cursor-pointer">
              <div className="placeholder-dark h-64 flex items-end p-5">
                <span className="text-white/20 text-[9px] tracking-wider">{o.label}</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B2D1B]/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <p className="text-[#C4963B] text-[10px] tracking-widest uppercase mb-1">{o.tag}</p>
                <h3 className="font-serif text-3xl font-black text-white mb-2">{o.name}</h3>
                <a href="#" className="text-white text-sm font-semibold flex items-center gap-1 group-hover:text-[#C4963B] transition-colors">
                  {o.cta} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
