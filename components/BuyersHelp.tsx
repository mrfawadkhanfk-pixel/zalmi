import { site } from "@/lib/site";

const problems = [
  {
    n: "01",
    title: "Authenticity",
    body:
      "The market is full of machine-stitched chappals sold as handmade. At a glance they look similar — but the leather is thinner, the stitching is uniform in a way that handwork never is, and the sole flexes differently underfoot. Once you know what to look for, the difference is clear.",
  },
  {
    n: "02",
    title: "Style confusion",
    body:
      "There are at least six distinct styles of Peshawari chappal, each with a different design, sole, and occasion fit. Buying a formal Norozi for everyday use, or an everyday Charsadda for a wedding, is an easy mistake when no one explains the differences. We do.",
  },
  {
    n: "03",
    title: "Trust",
    body:
      "With dozens of stores selling chappals online — some established, some anonymous listings — it is hard to know who actually delivers what they photograph. Below is an honest look at what different kinds of sellers offer right now.",
  },
];

const rows = [
  { store: `${site.name}`, best: "Full range — all variants, all occasions", price: "Rs 3,500 – 12,000", strength: "Handmade, original leather, nationwide COD", highlight: true },
  { store: "Established niche store", best: "Traditional variants, deep catalogue", price: "Rs 5,990 – 7,500", strength: "Strong variant depth, years in the trade", highlight: false },
  { store: "Premium retail brand", best: "Premium modern designs, men & women", price: "Rs 8,500 – 13,500", strength: "Premium cow leather, branded packaging", highlight: false },
  { store: "High-street chain", best: "Accessible everyday footwear", price: "Rs 2,700 – 11,800", strength: "Wide availability, consistent sizing", highlight: false },
  { store: "Small artisan workshop", best: "Artisan-focused traditional quality", price: "Rs 5,500 – 9,000", strength: "Handmade emphasis, regional craft knowledge", highlight: false },
];

export default function BuyersHelp() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-2">Buy With Confidence</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1B2D1B] mb-3">
            Finding the Right Peshawari Chappal — What Most Buyers Get Wrong
          </h2>
          <div className="w-12 h-0.5 bg-[#C4963B] mx-auto mt-3 mb-4"></div>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Buying a Peshawari chappal online should be simple. In practice, most buyers run into the same three
            problems before they can even place an order.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {problems.map((p) => (
            <div key={p.n} className="bg-[#F2EBD8] rounded-2xl p-6 border border-[#E2D0B0]">
              <div className="font-serif text-[#C4963B] text-2xl font-black mb-2">{p.n}</div>
              <h3 className="font-serif font-bold text-[#1B2D1B] text-lg mb-2">{p.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="text-center mb-8">
          <h3 className="font-serif text-2xl font-bold text-[#1B2D1B] mb-2">How the Options Compare</h3>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">
            An honest look at what different kinds of sellers offer — so you can see where we fit.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl shadow-sm">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="bg-[#1B2D1B] text-white">
                {["Seller Type", "Best For", "Price Range (PKR)", "Key Strength"].map((h) => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold tracking-widest uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={r.store}
                  className={r.highlight ? "bg-[#C4963B]/10 ring-1 ring-inset ring-[#C4963B]" : i % 2 === 0 ? "bg-white" : "bg-[#F9F5EC]"}
                >
                  <td className="px-5 py-4 font-semibold text-[#1B2D1B]">
                    {r.store}
                    {r.highlight && (
                      <span className="ml-2 align-middle bg-[#C4963B] text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">Us</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-gray-600">{r.best}</td>
                  <td className="px-5 py-4 text-gray-600 whitespace-nowrap">{r.price}</td>
                  <td className="px-5 py-4 text-gray-600">{r.strength}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-gray-600 text-sm max-w-2xl mx-auto mt-8">
          If you want the widest selection of authentic handmade styles — from a budget-friendly Charsadda to a
          premium Norozi — with cash on delivery and free shipping anywhere in Pakistan, {site.name} is built for
          exactly that.
        </p>
      </div>
    </section>
  );
}
