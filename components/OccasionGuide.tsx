const guides = [
  {
    title: "For Eid",
    body:
      "For Eid prayers and family visits, the right chappal is polished without being overdressed. A black or dark brown Norozi pairs cleanly with any formal shalwar kameez — white, off-white, or pastel. For a more contemporary look, a dark suede Kaptaan with an earth-tone kurta works well. For full traditional Pashtun dress, the classic Kheri in black remains the most culturally grounded choice.",
  },
  {
    title: "For Weddings",
    body:
      "Baraat and valima call for your sharpest pair. Patent leather Norozi or a high-lustre black Kaptaan are the strongest options. Pair with embroidered or structured shalwar kameez in deep colours — navy, bottle green, charcoal. Avoid tire-sole everyday styles at formal functions: the sole communicates the occasion as much as the leather does.",
  },
  {
    title: "For Everyday",
    body:
      "For daily use, comfort and durability matter more than finish. The Charsadda Gol T with a tire sole handles rough ground, long walks, and repeated wear better than any other variant, and softens to your foot shape over the first few weeks. The classic Kheri is a strong everyday choice too if you want a slightly more presentable look.",
  },
];

const pairing = [
  { rule: "Black chappal", with: "White, cream, or light-coloured kameez" },
  { rule: "Brown / camel chappal", with: "Earth-tone, olive, or coloured shalwar kameez" },
  { rule: "Dark brown chappal", with: "Works across almost everything" },
  { rule: "Patterned / embroidered fabric", with: "Keep the chappal neutral — black or dark brown" },
];

export default function OccasionGuide() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-2">Occasion &amp; Styling Guide</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1B2D1B] mb-3">
            Which Peshawari Chappal Is Right for You
          </h2>
          <div className="w-12 h-0.5 bg-[#C4963B] mx-auto mt-3 mb-4"></div>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Occasion, outfit, and colour all point to a different pair. Here is how to choose.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {guides.map((g) => (
            <div key={g.title} className="bg-[#F2EBD8] rounded-2xl p-6 border border-[#E2D0B0]">
              <h3 className="font-serif font-bold text-[#1B2D1B] text-lg mb-3">{g.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{g.body}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#1B2D1B] rounded-2xl p-8">
          <h3 className="font-serif font-bold text-white text-lg mb-1">Chappal &amp; Shalwar Kameez — Colour Matching</h3>
          <p className="text-gray-400 text-sm mb-6">A few simple pairing rules go a long way.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pairing.map((p) => (
              <div key={p.rule} className="flex items-start gap-3">
                <span className="text-[#C4963B] mt-0.5">→</span>
                <p className="text-sm text-gray-200">
                  <span className="font-semibold text-white">{p.rule}</span> — {p.with}
                </p>
              </div>
            ))}
          </div>
          <p className="text-gray-400 text-xs mt-6">
            One to avoid: brown chappal with black shalwar kameez — the contrast reads as accidental rather than intentional.
          </p>
        </div>
      </div>
    </section>
  );
}
