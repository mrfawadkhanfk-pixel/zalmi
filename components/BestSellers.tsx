const products = [
  { category: "Kaptaan", name: "Kaptaan Double Sole — Maroon", rating: 4.9, price: "Rs 5,800", original: null, badge: "BESTSELLER", sale: false, label: "PRODUCT · KAPTAAN CHAPPAL ON PLAIN CREAM BACKDROP, TOP 3/4 ANGLE" },
  { category: "Quetta", name: "Quetta Broadcut — Camel", rating: 4.9, price: "Rs 5,800", original: "Rs 6,400", badge: "BESTSELLER", sale: true, label: "PRODUCT · QUETTA CHAPPAL ON PLAIN CREAM BACKDROP, TOP 3/4 ANGLE" },
  { category: "Zardari", name: "Zardari Formal — Oxblood", rating: 5.0, price: "Rs 6,400", original: null, badge: "TOP RATED", sale: false, label: "PRODUCT · ZARDARI CHAPPAL ON PLAIN CREAM BACKDROP, TOP 3/4 ANGLE" },
  { category: "Panjedar", name: "Panjedar Woven — Honey", rating: 4.8, price: "Rs 5,300", original: "Rs 6,000", badge: "BESTSELLER", sale: true, label: "PRODUCT · PANJEDAR CHAPPAL ON PLAIN CREAM BACKDROP, TOP 3/4 ANGLE" },
];

export default function BestSellers() {
  return (
    <section className="py-16 bg-[#F2EBD8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-1">Customer Favourites</p>
            <h2 className="font-serif text-4xl font-black text-[#1B2D1B]">Best Sellers</h2>
          </div>
          <a href="#" className="text-sm text-[#1B2D1B] font-semibold flex items-center gap-1 hover:text-[#C4963B] transition-colors">
            View All →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p.name} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
              <div className="relative">
                <div className="placeholder-light h-52 flex items-end p-3">
                  <span className="text-[#1B2D1B]/30 text-[9px] tracking-wider text-center w-full">{p.label}</span>
                </div>
                <span className="absolute top-3 left-3 bg-[#1B2D1B] text-white text-[10px] font-bold px-2 py-0.5 rounded">{p.badge}</span>
                {p.sale && <span className="absolute top-3 right-3 bg-[#C4963B] text-white text-[10px] font-bold px-2 py-0.5 rounded">SALE</span>}
              </div>
              <div className="p-4">
                <p className="text-[#C4963B] text-[10px] font-bold tracking-widest uppercase mb-1">{p.category}</p>
                <h3 className="font-serif font-bold text-[#1B2D1B] text-base mb-1">{p.name}</h3>
                <div className="flex items-center gap-1.5 mb-2 text-sm">
                  <span className="text-[#C4963B]">★</span>
                  <span className="font-semibold text-[#1B2D1B]">{p.rating}</span>
                  <span className="text-gray-400 text-xs">· In stock</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-bold text-[#1B2D1B]">{p.price}</span>
                  {p.original && <span className="text-gray-400 text-sm line-through">{p.original}</span>}
                </div>
                <button className="w-full bg-[#1B2D1B] hover:bg-[#2a4429] text-white text-sm font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <span>🛒</span> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
