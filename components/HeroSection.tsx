"use client";
import { useState } from "react";

const slides = [
  {
    tag: "Eid & Wedding Ready",
    heading: "Dress the Occasion.\nHonour the Craft.",
    sub: "Hand-embroidered, double-soled, and finished to perfection — the chappals you reach for when it matters most.",
    cta: "Shop Occasion",
    cta2: "View All",
    imgLabel: "HERO PHOTO · EMBROIDERED FORMAL CHAPPAL CLOSE-UP, GOLD THREAD DETAIL ON DARK LEATHER",
  },
  {
    tag: "New Arrivals",
    heading: "Born in Peshawar.\nWorn Everywhere.",
    sub: "Every pair carries the soul of the city — cut by hand, stitched by masters, delivered to your door.",
    cta: "Shop New Arrivals",
    cta2: "View All",
    imgLabel: "HERO PHOTO · KAPTAAN CHAPPAL SIDE VIEW, NATURAL TAN LEATHER ON DARK SURFACE",
  },
  {
    tag: "Best Sellers",
    heading: "Trusted by\n50,000+ Customers.",
    sub: "Our most-loved styles — tried, tested, and worn across Pakistan. Find your favourite.",
    cta: "Shop Best Sellers",
    cta2: "View All",
    imgLabel: "HERO PHOTO · NOROZI CHAPPAL FLAT LAY, DARK BROWN LEATHER ON NEUTRAL BACKGROUND",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  return (
    <section className="relative bg-[#1B2D1B] overflow-hidden" style={{ minHeight: 420 }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch min-h-[420px]">
        {/* Text */}
        <div className="flex-1 flex flex-col justify-center px-10 py-16 text-white z-10">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
            <span className="inline-block w-8 h-px bg-[#C4963B]"></span>
            {slides[current].tag}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-black leading-tight mb-5 whitespace-pre-line">
            {slides[current].heading}
          </h1>
          <p className="text-gray-300 text-sm leading-relaxed mb-8 max-w-sm">
            {slides[current].sub}
          </p>
          <div className="flex gap-3">
            <button className="bg-[#C4963B] hover:bg-[#b3852e] text-white text-sm font-semibold px-6 py-3 rounded transition-colors">
              {slides[current].cta}
            </button>
            <button className="border border-white text-white text-sm font-semibold px-6 py-3 rounded hover:bg-white/10 transition-colors">
              {slides[current].cta2}
            </button>
          </div>
        </div>

        {/* Image placeholder */}
        <div className="flex-1 relative hidden md:block">
          <div className="placeholder-dark absolute inset-0 flex items-end p-4">
            <span className="text-white/30 text-[10px] tracking-wider text-center w-full">{slides[current].imgLabel}</span>
          </div>
        </div>
      </div>

      {/* Prev/Next */}
      <button
        onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-20"
        aria-label="Previous"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
      </button>
      <button
        onClick={() => setCurrent((c) => (c + 1) % slides.length)}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-20"
        aria-label="Next"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-colors ${i === current ? "bg-[#C4963B]" : "bg-white/40"}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
