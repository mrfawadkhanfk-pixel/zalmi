const styles = [
  {
    name: "Kaptaan Chappal",
    tagline: "Bold, Masculine, and Modern",
    paras: [
      "The Kaptaan is the most recognised Peshawari style outside KPK. Its defining feature is a wide, structured front strap with a clean edge and a pronounced toe — bold without being showy. It became widely associated with Imran Khan's public style, which brought it into mainstream Pakistani men's fashion well beyond its Pashtun origins.",
      "It suits men who want a traditional chappal with a strong, confident silhouette. It works with formal shalwar kameez for Eid and equally well with a casual kurta for everyday wear. Made from premium cow leather with a tire or vibram sole, it sits in the mid-to-premium range.",
    ],
    price: "Rs 5,990",
    cta: "Shop Kaptaan Chappal",
    label: "KAPTAAN CHAPPAL · BOLD WIDE-STRAP, TAN LEATHER, 3/4 ANGLE",
  },
  {
    name: "Norozi Chappal",
    tagline: "High-Lustre Finish from Quetta",
    paras: [
      "The Norozi draws its character from Quetta's craftsmanship tradition. What sets it apart is the finish — a high-lustre, polished surface that catches light the way formal leather shoes do. The front coverage is fuller than a standard Kheri, and the overall shape is more refined.",
      "This is the chappal for formal occasions. For a baraat, a valima, or a formal Eid gathering, the black or dark brown Norozi pairs cleanly with structured shalwar kameez. Available in genuine cow leather with a leather or rubber sole.",
    ],
    price: "Rs 6,500",
    cta: "Browse Norozi Designs",
    label: "NOROZI CHAPPAL · HIGH-LUSTRE BLACK LEATHER, FLAT LAY",
  },
  {
    name: "Zalmi Chappal",
    tagline: "The Peshawar Zalmi Fan Favourite",
    paras: [
      "The Zalmi chappal takes its name from Peshawar Zalmi, the PSL franchise that brought the spirit of KPK into Pakistan's cricket culture. The design leans contemporary — clean lines, a slightly narrower strap profile, and a modern sole construction that suits younger buyers.",
      "It is a good everyday choice for men who want a Peshawari style with a contemporary edge. Comfortable for extended wear, easy to pair with both casual kurtas and smart-casual outfits. Popular among university-age buyers and urban professionals who grew up with PSL culture.",
    ],
    price: "Rs 5,500",
    cta: "Shop Zalmi Chappal",
    label: "ZALMI CHAPPAL · MODERN MINIMAL BLACK, SIDE VIEW",
  },
  {
    name: "Charsadda Gol T Chappal",
    tagline: "The Original Everyday Classic",
    paras: [
      "The Charsadda Gol T is the closest thing this category has to a workhorse. It comes from Charsadda district in KPK — historically one of the most productive regions for handmade chappal craft. The design is straightforward: a round toe, a T-shaped strap across the front, and a thick tire sole built for durability on rough ground.",
      "It is not a formal chappal. It is the one you wear to the market, to a family gathering in the village, on a long walking day, or as your go-to daily sandal. The tire sole lasts. The leather moulds to your foot over time. The price is honest.",
    ],
    price: "Rs 3,500",
    cta: "Shop Charsadda Gol T",
    label: "CHARSADDA GOL T · ROUND TOE, THICK TIRE SOLE, TOP VIEW",
  },
  {
    name: "Kheri",
    tagline: "The Timeless Classic Peshawari Silhouette",
    paras: [
      "The Kheri is what most people picture when they hear “Peshawari chappal.” Semi-closed front, crossed leather straps, adjustable heel buckle, flat profile. It is the oldest and most widely worn style — common across KPK, Punjab, and Pakistani communities abroad.",
      "Its versatility is its strength. The Kheri suits casual wear, light formal occasions, and daily use equally well. Available in black, brown, camel, and mustard, in both cow and calf leather. If you are buying your first Peshawari chappal, start here.",
    ],
    price: "Rs 4,500",
    cta: "Shop Classic Kheri",
    label: "KHERI · SEMI-CLOSED CROSSED STRAPS, CAMEL LEATHER",
  },
  {
    name: "Suede & Patent Leather Variants",
    tagline: "Contemporary Interpretations",
    paras: [
      "Beyond the traditional leathers, we offer Peshawari chappals in suede and patent finishes. Suede gives a softer, matte look that works well with contemporary ethnic outfits — particularly lighter fabric shalwar kameez in summer. Patent leather is sharply formal, ideal for wedding functions where you want maximum finish.",
      "Both variants follow the same handmade construction as our standard range. The difference is surface and occasion, not quality.",
    ],
    price: null,
    cta: "Explore All Variants",
    label: "SUEDE & PATENT · TWO FINISH DETAIL SHOTS SIDE BY SIDE",
  },
];

export default function StylesExplained() {
  return (
    <section id="styles" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-2">Know Your Chappal</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1B2D1B] mb-3">
            Every Style Explained — From Kaptaan to Norozi to Charsadda
          </h2>
          <div className="w-12 h-0.5 bg-[#C4963B] mx-auto mt-3 mb-4"></div>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            There is no single &ldquo;Peshawari chappal.&rdquo; The name covers a family of traditional handmade
            sandals, each shaped by a different region, design tradition, and purpose. Here is what to know about each.
          </p>
        </div>

        <div className="space-y-16">
          {styles.map((s, i) => (
            <div
              key={s.name}
              className={`flex flex-col ${i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-8 md:gap-12 items-center`}
            >
              <div className="w-full md:w-1/2">
                <div className="placeholder-light rounded-2xl h-64 flex items-end p-4">
                  <span className="text-[#1B2D1B]/30 text-[9px] tracking-wider">{s.label}</span>
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-2">{s.tagline}</p>
                <h3 className="font-serif text-2xl font-bold text-[#1B2D1B] mb-4">{s.name}</h3>
                {s.paras.map((p, j) => (
                  <p key={j} className="text-gray-600 text-sm leading-relaxed mb-3">{p}</p>
                ))}
                <div className="flex items-center gap-4 mt-5">
                  {s.price && (
                    <span className="text-[#1B2D1B] text-sm font-semibold">
                      Starting from <span className="text-[#C4963B]">{s.price}</span>
                    </span>
                  )}
                  <a href="#collections" className="text-[#C4963B] text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                    {s.cta} <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
