const cities = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Peshawar", "Multan", "Faisalabad", "Quetta"];

export default function NationwideDelivery() {
  return (
    <section className="py-20 bg-[#F2EBD8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row">
          {/* Text */}
          <div className="flex-1 p-10">
            <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-3">We Deliver Everywhere</p>
            <h2 className="font-serif text-3xl font-black text-[#1B2D1B] mb-3">Nationwide Delivery, Cash on Delivery</h2>
            <p className="text-gray-500 text-sm mb-6">
              Free shipping to all major cities and beyond. Pay only when your order reaches your door — no advance required.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {cities.map((city) => (
                <span key={city} className="border border-[#E2D0B0] text-[#1B2D1B] text-xs font-medium px-3 py-1.5 rounded-full">{city}</span>
              ))}
              <span className="border border-[#E2D0B0] text-[#C4963B] text-xs font-medium px-3 py-1.5 rounded-full">+ all of Pakistan</span>
            </div>

            <div className="flex gap-6 mb-8 text-sm text-gray-600">
              <span className="flex items-center gap-1.5">🚚 3–5 day delivery</span>
              <span className="flex items-center gap-1.5">🛡️ 7-day easy returns</span>
            </div>

            <button className="bg-[#1B2D1B] hover:bg-[#2a4429] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors flex items-center gap-2">
              Start Shopping →
            </button>
          </div>

          {/* Map placeholder */}
          <div className="flex-1 min-h-[300px] relative">
            <div className="placeholder-light absolute inset-0 flex items-end p-5">
              <span className="text-[#1B2D1B]/20 text-[9px] tracking-wider">MAP / DELIVERY · STYLIZED MAP OF PAKISTAN WITH CITY PINS, OR COURIER HANDING PARCEL AT DOOR</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
