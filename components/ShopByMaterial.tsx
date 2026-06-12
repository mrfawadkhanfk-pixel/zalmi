const materials = [
  { name: "Leather", sub: "Full-grain genuine", label: "LEATHER · DETAIL / TEXTURE SHOT" },
  { name: "Suede", sub: "Soft matte finish", label: "SUEDE · DETAIL / TEXTURE SHOT" },
  { name: "Handmade", sub: "Hand-stitched", label: "HANDMADE · DETAIL / TEXTURE SHOT" },
  { name: "Double Sole", sub: "Extra durability", label: "DOUBLE SOLE · DETAIL / TEXTURE SHOT" },
  { name: "Vibram Sole", sub: "Premium grip", label: "VIBRAM SOLE · DETAIL / TEXTURE SHOT" },
  { name: "Embroidered", sub: "Gold-thread detail", label: "EMBROIDERED · DETAIL / TEXTURE SHOT" },
];

export default function ShopByMaterial() {
  return (
    <section className="py-20 bg-[#1B2D1B]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-2">Built Your Way</p>
          <h2 className="font-serif text-4xl font-bold text-white mb-1">Shop by Material & Make</h2>
          <div className="w-12 h-0.5 bg-[#C4963B] mx-auto mt-3"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {materials.map((m) => (
            <div key={m.name} className="rounded-xl overflow-hidden group cursor-pointer hover:ring-1 hover:ring-[#C4963B] transition-all">
              <div className="placeholder-dark h-44 flex items-end p-3">
                <span className="text-white/20 text-[9px] tracking-wider">{m.label}</span>
              </div>
              <div className="bg-[#162614] px-4 py-3">
                <h3 className="font-serif font-bold text-white text-base">{m.name}</h3>
                <p className="text-[#C4963B] text-xs">{m.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
