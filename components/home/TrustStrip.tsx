const items = [
  { icon: "🚚", label: "Free Shipping Nationwide" },
  { icon: "🐄", label: "Original Leather" },
  { icon: "🧵", label: "Handcrafted by Artisans" },
  { icon: "💵", label: "Cash on Delivery" },
];

export default function TrustStrip() {
  return (
    <section aria-label="Why shop with us" className="border-y border-white/5 bg-[#162614]">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 py-4 md:grid-cols-4">
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2.5 text-white">
            <span aria-hidden="true" className="text-xl">{item.icon}</span>
            <span className="text-sm font-medium">{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
