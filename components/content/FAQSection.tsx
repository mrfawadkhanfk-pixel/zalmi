"use client";
import { useState } from "react";
import type { FaqItem } from "@/types/content";

interface FAQSectionProps {
  faqs: FaqItem[];
  heading?: string;
  eyebrow?: string;
  tone?: "cream" | "white";
}

export default function FAQSection({
  faqs,
  heading = "Frequently Asked Questions",
  eyebrow = "Good to Know",
  tone = "cream",
}: FAQSectionProps) {
  const [open, setOpen] = useState<number | null>(null);
  if (faqs.length === 0) return null;

  return (
    <section className={tone === "cream" ? "bg-[#F2EBD8] py-16" : "bg-white py-16"}>
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-10 text-center">
          {eyebrow ? (
            <p className="mb-2 text-xs uppercase tracking-widest text-[#C4963B]">{eyebrow}</p>
          ) : null}
          <h2 className="font-serif text-2xl font-bold text-[#1B2D1B] md:text-3xl">{heading}</h2>
          <div className="mx-auto mt-3 h-0.5 w-12 bg-[#C4963B]" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="overflow-hidden rounded-xl border border-[#E2D0B0] bg-white">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-medium text-[#1B2D1B] transition-colors hover:bg-[#F9F5EC] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C4963B]"
                  >
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className={`text-lg text-[#C4963B] transition-transform ${isOpen ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                {isOpen ? (
                  <div className="border-t border-[#E2D0B0] px-6 pb-5 pt-4 text-sm leading-relaxed text-gray-600">
                    {faq.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
