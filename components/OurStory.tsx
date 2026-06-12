export default function OurStory() {
  return (
    <section className="bg-[#1B2D1B]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row">
        {/* Image */}
        <div className="flex-1 min-h-[420px] relative">
          <div className="placeholder-dark absolute inset-0 flex items-end p-5">
            <span className="text-white/20 text-[9px] tracking-wider">STORY · ARTISAN HAND-STITCHING A CHAPPAL IN WORKSHOP, TOOLS, LEATHER OFFCUTS, WARM WINDOW LIGHT — OR SHORT LOOPING VIDEO</span>
          </div>
        </div>

        {/* Text */}
        <div className="flex-1 flex flex-col justify-center px-10 py-16 text-white">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
            <span className="inline-block w-8 h-px bg-[#C4963B]"></span>
            Our Story
          </p>
          <h2 className="font-serif text-4xl font-black leading-tight mb-6">
            A Craft Passed Down Through Generations.
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            Zalmi & Sons began in 2015 with a single workshop and an unshakeable belief: that a chappal should be cut, stitched and finished entirely by hand. Every pair we make passes through the hands of master artisans who learned the craft from their fathers — and theirs before them.
          </p>
          <p className="text-gray-300 text-sm leading-relaxed mb-8">
            We use only full-grain leather, traditional techniques, and zero shortcuts. The result is footwear that carries the soul of Peshawar in every stitch — comfortable from day one, and built to be worn for years.
          </p>

          <div className="flex gap-10 mb-8">
            {[["50k+", "Pairs delivered"], ["100%", "Genuine leather"], ["4.9★", "Avg. rating"]].map(([stat, label]) => (
              <div key={label}>
                <div className="text-[#C4963B] font-bold text-2xl font-serif">{stat}</div>
                <div className="text-gray-400 text-xs">{label}</div>
              </div>
            ))}
          </div>

          <button className="self-start border border-[#C4963B] text-[#C4963B] hover:bg-[#C4963B] hover:text-white text-sm font-semibold px-6 py-3 rounded transition-colors flex items-center gap-2">
            Read Our Full Story →
          </button>
        </div>
      </div>
    </section>
  );
}
