const bands = [
  {
    tier: "Entry",
    range: "Rs 2,700 – 4,500",
    body: "Machine-stitched, standard leather, tire sole. Good for casual daily use and budget buyers.",
    life: "1–2 years with regular wear",
  },
  {
    tier: "Mid-range",
    range: "Rs 5,000 – 8,500",
    body: "Handmade, genuine cow leather, tire or vibram sole. The most popular band — covers Kaptaan, Zalmi, Charsadda, and classic Kheri.",
    life: "3–4 years with basic care",
    featured: true,
  },
  {
    tier: "Premium",
    range: "Rs 9,000 – 13,500+",
    body: "Full handmade construction, calf leather, vibram or leather sole, formal finishes. Norozi, patent leather, and select Kaptaan variants.",
    life: "Maximum lifespan",
  },
];

const sizes = [
  { cm: "Up to 24 cm", size: "Size 6" },
  { cm: "24.5 – 25.5 cm", size: "Size 7" },
  { cm: "26 – 27 cm", size: "Size 8" },
  { cm: "27.5 – 28.5 cm", size: "Size 9" },
  { cm: "29 – 30 cm", size: "Size 10" },
  { cm: "30.5 cm and above", size: "Size 11" },
];

export default function BuyingGuide() {
  return (
    <section id="buying-guide" className="py-20 bg-[#F2EBD8]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-2">Before You Order</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1B2D1B] mb-3">
            Buying Guide — Price Ranges, Sizing &amp; How to Choose
          </h2>
          <div className="w-12 h-0.5 bg-[#C4963B] mx-auto mt-3"></div>
        </div>

        {/* Price bands */}
        <h3 className="font-serif text-xl font-bold text-[#1B2D1B] mb-5">Peshawari Chappal Price in Pakistan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {bands.map((b) => (
            <div
              key={b.tier}
              className={`rounded-2xl p-6 border ${b.featured ? "bg-[#1B2D1B] border-[#1B2D1B] text-white" : "bg-white border-[#E2D0B0]"}`}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className={`font-serif font-bold ${b.featured ? "text-white" : "text-[#1B2D1B]"}`}>{b.tier}</h4>
                {b.featured && (
                  <span className="bg-[#C4963B] text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Most popular</span>
                )}
              </div>
              <p className="text-[#C4963B] font-bold text-lg mb-3">{b.range}</p>
              <p className={`text-sm leading-relaxed mb-4 ${b.featured ? "text-gray-300" : "text-gray-600"}`}>{b.body}</p>
              <p className={`text-xs ${b.featured ? "text-gray-400" : "text-gray-500"}`}>Lasts: {b.life}</p>
            </div>
          ))}
        </div>

        {/* Handmade vs machine */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-center">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#1B2D1B] mb-3">Handmade vs Machine-Made — Which Is Worth It?</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              Handmade chappals cost more for two practical reasons: they take longer to make, and the materials are
              better. The leather is cut and shaped by hand, so the artisan adjusts for grain direction and natural
              variations in the hide, and the stitching is stronger along the seam.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Over time, handmade leather moulds to the shape of your foot. Machine-made chappals do not — they stay
              rigid, or they crack. For regular wearers, a mid-range handmade pair is better value over two to three
              years than replacing cheaper pairs repeatedly. For occasional use, an entry-level pair is fine.
            </p>
          </div>
          <div className="placeholder-light rounded-2xl h-56 flex items-end p-4">
            <span className="text-[#1B2D1B]/30 text-[9px] tracking-wider">DETAIL · HAND-STITCHED SEAM VS MACHINE SEAM, CLOSE COMPARISON</span>
          </div>
        </div>

        {/* Size guide */}
        <h3 className="font-serif text-xl font-bold text-[#1B2D1B] mb-3">How to Find Your Size</h3>
        <p className="text-gray-600 text-sm mb-6 max-w-2xl">
          Peshawari chappals are sized by foot length in centimetres. Measure from the back of the heel to the tip of
          the longest toe on a flat surface. Between sizes? Go one size up — the adjustable heel strap compensates for
          minor width differences, and chappals fit comfortably with a little toe room.
        </p>
        <div className="max-w-md overflow-x-auto rounded-xl shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#1B2D1B] text-white">
                <th className="text-left px-5 py-3 text-xs font-semibold tracking-widest uppercase">Foot Length</th>
                <th className="text-left px-5 py-3 text-xs font-semibold tracking-widest uppercase">Chappal Size</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map((s, i) => (
                <tr key={s.size} className={i % 2 === 0 ? "bg-white" : "bg-[#F9F5EC]"}>
                  <td className="px-5 py-3 text-gray-600">{s.cm}</td>
                  <td className="px-5 py-3 font-semibold text-[#1B2D1B]">{s.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
