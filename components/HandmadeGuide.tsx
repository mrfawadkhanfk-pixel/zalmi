const soles = [
  { name: "Tire Sole", best: "Everyday · Charsadda & Kheri", body: "Recycled truck-tire rubber, cut and shaped by hand. Grips well on rough terrain, resists wear for years, and keeps costs reasonable. The traditional choice." },
  { name: "Vibram Sole", best: "Premium · Kaptaan & Norozi", body: "A step up in comfort engineering. It absorbs shock better, which matters if you spend long hours on your feet or walk on hard urban surfaces." },
  { name: "Leather Sole", best: "Formal · Weddings", body: "Used on formal styles where appearance matters more than rugged durability. Clean and traditional, but wears faster than rubber. Best for occasional formal use." },
];

const construction = [
  { title: "Padded foam insole", body: "Reduces foot fatigue significantly through a long Eid day or multi-event wedding. Without it, even good leather feels hard after a few hours." },
  { title: "Adjustable heel strap", body: "A metal buckle lets you fine-tune the fit so the chappal sits firmly without pinching, and compensates for minor width differences." },
  { title: "Double sole", body: "Two layers bonded and stitched together add cushioning and considerably extend the usable life of the chappal." },
];

export default function HandmadeGuide() {
  return (
    <section className="py-20 bg-[#F2EBD8]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-2">How to Spot the Real Thing</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1B2D1B] mb-3">
            What Makes a Peshawari Chappal Genuinely Handmade
          </h2>
          <div className="w-12 h-0.5 bg-[#C4963B] mx-auto mt-3 mb-4"></div>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Most listings claim &ldquo;original leather&rdquo; and &ldquo;handmade.&rdquo; Few explain what that
            actually means, or how to verify it. Here is a clear breakdown of leather, sole, and stitching.
          </p>
        </div>

        {/* Leather */}
        <h3 className="font-serif text-xl font-bold text-[#1B2D1B] mb-5">Premium Cow Leather vs Calf Leather</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E2D0B0]">
            <h4 className="font-serif font-bold text-[#1B2D1B] mb-2">Cow Leather</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              The standard for most quality chappals. When genuine, it has a natural grain — not perfectly uniform,
              not artificially smooth. Bend a new pair gently: real leather flexes without cracking at the fold, and
              carries a faint, clean leather smell that synthetic material cannot replicate.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-[#E2D0B0]">
            <h4 className="font-serif font-bold text-[#1B2D1B] mb-2">Calf Leather</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Finer: a tighter grain, softer surface, and more refined finish. It is used in premium variants — Norozi
              formal styles and higher-end Kaptaan designs. The cost is higher, but the appearance and long-term
              comfort are noticeably better.
            </p>
          </div>
        </div>
        <p className="text-sm text-[#1B2D1B] bg-[#C4963B]/10 border border-[#C4963B]/30 rounded-xl px-5 py-4 mb-16">
          <span className="font-semibold">What to avoid:</span> stiff, perfectly uniform surfaces with a strong
          chemical smell. These are usually bonded or split leather — cheaper materials that crack within months.
        </p>

        {/* Sole */}
        <h3 className="font-serif text-xl font-bold text-[#1B2D1B] mb-5">Tire, Vibram, and Leather Soles — Which Lasts Longest</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {soles.map((s) => (
            <div key={s.name} className="bg-white rounded-2xl p-6 border border-[#E2D0B0]">
              <h4 className="font-serif font-bold text-[#1B2D1B] mb-1">{s.name}</h4>
              <p className="text-[#C4963B] text-[11px] font-semibold tracking-wide uppercase mb-3">{s.best}</p>
              <p className="text-gray-600 text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        {/* Stitching */}
        <h3 className="font-serif text-xl font-bold text-[#1B2D1B] mb-5">Hand-Stitching vs Machine-Stitching</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          <div className="bg-white rounded-2xl p-6 border border-[#E2D0B0]">
            <h4 className="font-serif font-bold text-[#1B2D1B] mb-2">Hand-stitched</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Slight variations in spacing. The thread is a thicker waxed cord, and the seam edges are finished by
              hand, giving them a slightly raised, textured feel. Run your finger along the strap edge — you will feel
              the individual stitch points.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-[#E2D0B0]">
            <h4 className="font-serif font-bold text-[#1B2D1B] mb-2">Machine-stitched</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Perfectly even spacing, finer thread, and a seam that lies flat. There is nothing wrong with it on an
              entry-level chappal, but it lacks the structural strength and cultural character of handwork.
            </p>
          </div>
        </div>

        {/* Inner construction */}
        <h3 className="font-serif text-xl font-bold text-[#1B2D1B] mb-5">The Inner Construction — Where All-Day Comfort Comes From</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {construction.map((c) => (
            <div key={c.title} className="bg-white rounded-2xl p-6 border border-[#E2D0B0]">
              <h4 className="font-serif font-bold text-[#1B2D1B] mb-2">{c.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
