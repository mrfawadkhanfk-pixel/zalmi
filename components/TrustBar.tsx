const items = [
  { icon: "🚚", title: "Free Shipping", sub: "Nationwide delivery" },
  { icon: "💳", title: "Cash on Delivery", sub: "Pay when it arrives" },
  { icon: "🛡️", title: "100% Genuine Leather", sub: "No synthetics, ever" },
  { icon: "✋", title: "Handmade", sub: "Master artisans" },
];

export default function TrustBar() {
  return (
    <div className="bg-[#1B2D1B] py-4">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 px-6">
        {items.map((item) => (
          <div key={item.title} className="flex items-center gap-3 text-white">
            <span className="text-xl">{item.icon}</span>
            <div>
              <div className="text-sm font-semibold">{item.title}</div>
              <div className="text-xs text-gray-400">{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
