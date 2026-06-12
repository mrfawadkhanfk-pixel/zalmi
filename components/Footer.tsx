const collections = ["Norozi Chappal", "Kaptaan Chappal", "Charsadda Chappal", "Zalmi Chappal", "Zardari Chappal", "Panjedar Chappal", "Kohati Chappal", "Quetta Chappal", "Peshawari Kheri"];
const help = ["Size Guide", "Leather Care Guide", "Shipping & Delivery", "Returns & Exchanges", "Track Your Order", "FAQ"];
const company = ["Our Story", "Contact Us", "Wholesale", "Privacy Policy", "Terms of Service"];

export default function Footer() {
  return (
    <footer className="bg-[#1B2D1B] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#C4963B] flex items-center justify-center text-white font-bold text-sm font-serif">Z</div>
              <span className="font-bold text-lg tracking-wide font-serif">ZALMI & SONS</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Authentic handcrafted Peshawari chappals, made by master artisans in Pakistan since 2015. 100% genuine leather, built to last.
            </p>
            <div className="flex gap-3">
              {["instagram", "tiktok", "pinterest"].map((s) => (
                <a key={s} href="#" aria-label={s} className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:border-[#C4963B] hover:text-[#C4963B] transition-colors">
                  <span className="text-xs">{s[0].toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-5 text-gray-300">Collections</h4>
            <ul className="space-y-2">
              {collections.map((c) => (
                <li key={c}><a href="#" className="text-sm text-gray-400 hover:text-[#C4963B] transition-colors">{c}</a></li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-5 text-gray-300">Help</h4>
            <ul className="space-y-2">
              {help.map((h) => (
                <li key={h}><a href="#" className="text-sm text-gray-400 hover:text-[#C4963B] transition-colors">{h}</a></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-5 text-gray-300">Company</h4>
            <ul className="space-y-2 mb-5">
              {company.map((c) => (
                <li key={c}><a href="#" className="text-sm text-gray-400 hover:text-[#C4963B] transition-colors">{c}</a></li>
              ))}
            </ul>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2"><span>✉</span><a href="mailto:care@zalmiandsons.pk" className="hover:text-[#C4963B] transition-colors">care@zalmiandsons.pk</a></div>
              <div className="flex items-center gap-2"><span>📞</span><a href="tel:03112956100" className="hover:text-[#C4963B] transition-colors">0311 ZALMI 00</a></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">© 2026 Zalmi & Sons. Handcrafted with pride in Pakistan.</p>
          <div className="flex items-center gap-2">
            {["COD", "Visa", "Mastercard", "Easypaisa"].map((m) => (
              <span key={m} className="bg-white/10 text-gray-300 text-[10px] font-semibold px-3 py-1.5 rounded">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
