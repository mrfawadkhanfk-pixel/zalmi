const rows = [
  { style: "Norozi", silhouette: "Single sleek strap", sole: "Leather sole", bestFor: "Everyday & smart-casual", weight: "Light", from: "Rs 4,200" },
  { style: "Kaptaan", silhouette: "Bold wide-strap", sole: "Double sole", bestFor: "Statement & daily wear", weight: "Medium", from: "Rs 5,500" },
  { style: "Charsadda", silhouette: "Rugged broad cut", sole: "Tyre / Vibram", bestFor: "Heavy-duty outdoors", weight: "Heavy", from: "Rs 6,200" },
  { style: "Zalmi", silhouette: "Modern minimal", sole: "Double sole", bestFor: "Contemporary looks", weight: "Medium", from: "Rs 5,900" },
  { style: "Quetta", silhouette: "Broad Balochi", sole: "Double leather", bestFor: "Comfort & durability", weight: "Heavy", from: "Rs 5,800" },
];

export default function CompareClassics() {
  return (
    <section className="py-20 bg-[#F2EBD8]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-2">Find Your Fit</p>
          <h2 className="font-serif text-4xl font-bold text-[#1B2D1B] mb-3">Compare the Classics</h2>
          <p className="text-gray-500 text-sm">Not sure where to start? Here's how our most-loved styles stack up.</p>
        </div>

        <div className="overflow-x-auto rounded-xl shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#1B2D1B] text-white">
                {["Style", "Silhouette", "Sole", "Best For", "Weight", "From"].map((h) => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold tracking-widest uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.style} className={i % 2 === 0 ? "bg-white" : "bg-[#F9F5EC]"}>
                  <td className="px-5 py-4 font-semibold text-[#1B2D1B]">{r.style}</td>
                  <td className="px-5 py-4 text-gray-600">{r.silhouette}</td>
                  <td className="px-5 py-4 text-gray-600">{r.sole}</td>
                  <td className="px-5 py-4 text-gray-600">{r.bestFor}</td>
                  <td className="px-5 py-4 text-gray-600">{r.weight}</td>
                  <td className="px-5 py-4 font-semibold text-[#C4963B]">{r.from}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
