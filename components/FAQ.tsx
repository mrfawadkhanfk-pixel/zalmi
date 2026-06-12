"use client";
import { useState } from "react";

const faqs = [
  { q: "Are your chappals made from genuine leather?", a: "Yes — 100%. We use only full-grain cowhide leather sourced from trusted tanneries. No synthetic materials are ever used in our chappals." },
  { q: "How do I choose the right size?", a: "Our chappals follow standard Pakistani sizing. We recommend measuring your foot length and referring to our size guide. When in doubt, size up — leather molds to your foot over time." },
  { q: "Do you offer Cash on Delivery?", a: "Absolutely. We offer Cash on Delivery (COD) across Pakistan. You pay only when your order arrives at your door — no advance payment required." },
  { q: "How long does delivery take?", a: "Standard delivery takes 3–5 working days to major cities. Remote areas may take 5–7 days. You'll receive a tracking number once your order is dispatched." },
  { q: "Is shipping really free?", a: "Yes! We offer free shipping on all orders across Pakistan, no minimum order value required." },
  { q: "What is your return policy?", a: "We accept returns within 7 days of delivery for unworn chappals in their original condition. Contact us at care@zalmiandsons.pk to initiate a return." },
  { q: "How should I care for my leather chappals?", a: "Wipe with a dry cloth after use, apply leather conditioner monthly, and keep away from prolonged water exposure. Store in a cool, dry place." },
  { q: "Will the chappals be comfortable straight away?", a: "Genuine leather chappals require a short break-in period of 3–5 wears. After that, they mold to your foot shape for a custom fit that only improves with time." },
  { q: "Do you ship internationally?", a: "Currently we ship within Pakistan only. International shipping is coming soon — follow us on Instagram for updates." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 bg-[#F2EBD8]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[#C4963B] text-xs tracking-widest uppercase mb-2">Good to Know</p>
          <h2 className="font-serif text-4xl font-bold text-[#1B2D1B] mb-3">Frequently Asked Questions</h2>
          <div className="w-12 h-0.5 bg-[#C4963B] mx-auto mt-3"></div>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl border border-[#E2D0B0] overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left text-[#1B2D1B] font-medium text-sm hover:bg-[#F9F5EC] transition-colors"
              >
                <span>{faq.q}</span>
                <span className={`text-[#C4963B] text-lg transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-[#E2D0B0] pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
