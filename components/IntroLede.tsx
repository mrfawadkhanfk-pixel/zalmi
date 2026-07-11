import { site } from "@/lib/site";

export default function IntroLede() {
  return (
    <section className="bg-[#F2EBD8] py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-4">
          Handmade in Peshawar · Delivered Across Pakistan
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-black text-[#1B2D1B] leading-tight mb-6">
          Best Peshawari Chappal in Pakistan — Handmade Leather, Top Designs &amp; Nationwide Delivery
        </h2>
        <p className="text-gray-600 text-base leading-relaxed mb-4">
          Pakistan&apos;s most iconic traditional footwear has its roots deep in the valleys and workshops of
          Peshawar and Khyber Pakhtunkhwa. The Peshawari chappal is not just a sandal — it is a piece of living
          craft, shaped by generations of artisans who understood leather, stitching, and the demands of everyday
          Pakistani life.
        </p>
        <p className="text-gray-600 text-base leading-relaxed mb-8">
          We have been crafting authentic Peshawari chappals since {site.since}, offering every major style —
          Kaptaan, Norozi, Zalmi, Charsadda, and classic Kheri — in genuine cow and calf leather. Whether you are
          shopping for Eid, a wedding, or daily wear, you will find the right pair here, with honest pricing and
          delivery to every city across Pakistan.
        </p>
        <a
          href="#collections"
          className="inline-flex items-center gap-2 bg-[#C4963B] hover:bg-[#b3852e] text-white text-sm font-semibold px-7 py-3.5 rounded transition-colors"
        >
          Shop Handmade Peshawari Chappals →
        </a>
      </div>
    </section>
  );
}
