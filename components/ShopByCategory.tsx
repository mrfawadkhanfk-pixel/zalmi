const categories = [
  { name: "Norozi Chappal", desc: "Sleek single-strap classic for everyday elegance.", label: "CATEGORY · NOROZI CHAPPAL, SINGLE HERO PAIR ANGLED ON CREAM" },
  { name: "Kaptaan Chappal", desc: "Our iconic bold style — a statement on every step.", label: "CATEGORY · KAPTAAN CHAPPAL, SINGLE HERO PAIR ANGLED ON CREAM" },
  { name: "Charsadda Chappal", desc: "Rugged, heavy-duty build for the long haul.", label: "CATEGORY · CHARSADDA CHAPPAL, SINGLE HERO PAIR ANGLED ON CREAM" },
  { name: "Zalmi Chappal", desc: "A modern silhouette with timeless comfort.", label: "CATEGORY · ZALMI CHAPPAL, SINGLE HERO PAIR ANGLED ON CREAM" },
  { name: "Zardari Chappal", desc: "Refined formal finish for important occasions.", label: "CATEGORY · ZARDARI CHAPPAL, SINGLE HERO PAIR ANGLED ON CREAM" },
  { name: "Panjedar Chappal", desc: "Distinctive five-panel woven craftsmanship.", label: "CATEGORY · PANJEDAR CHAPPAL, SINGLE HERO PAIR ANGLED ON CREAM" },
  { name: "Kohati Chappal", desc: "Lightweight comfort built for all-day wear.", label: "CATEGORY · KOHATI CHAPPAL, SINGLE HERO PAIR ANGLED ON CREAM" },
  { name: "Quetta Chappal", desc: "Broad, sturdy Balochi cut made to endure.", label: "CATEGORY · QUETTA CHAPPAL, SINGLE HERO PAIR ANGLED ON CREAM" },
  { name: "Peshawari Kheri", desc: "Closed traditional khussa, fully handcrafted.", label: "CATEGORY · PESHAWARI KHERI, SINGLE HERO PAIR ANGLED ON CREAM" },
];

export default function ShopByCategory() {
  return (
    <section className="py-20 bg-[#F2EBD8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-2">The Collections</p>
          <h2 className="font-serif text-4xl font-bold text-[#1B2D1B] mb-1">Shop by Category</h2>
          <div className="w-12 h-0.5 bg-[#C4963B] mx-auto mt-3 mb-4"></div>
          <p className="text-gray-600 text-sm max-w-lg mx-auto">
            Nine distinct styles, each rooted in a region and a story. Find the silhouette that speaks to you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div key={cat.name} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
              <div className="placeholder-light h-52 flex items-end p-3">
                <span className="text-[#1B2D1B]/30 text-[9px] tracking-wider">{cat.label}</span>
              </div>
              <div className="p-5">
                <h3 className="font-serif font-bold text-[#1B2D1B] text-lg mb-1">{cat.name}</h3>
                <p className="text-gray-500 text-sm mb-3">{cat.desc}</p>
                <a href="#" className="text-[#C4963B] text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  View Collection <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
