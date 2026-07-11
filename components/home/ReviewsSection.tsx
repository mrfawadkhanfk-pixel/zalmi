import { getReviews, getReviewStats } from "@/data/reviews";
import SectionHeading from "./SectionHeading";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ReviewsSection() {
  const reviews = getReviews();
  const { average, count } = getReviewStats();

  return (
    <section className="bg-[#F2EBD8] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Loved by Customers"
          title="What Our Customers Say"
          subtitle={`Rated ${average} out of 5 across ${count} recent customer reviews.`}
        />
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.id} className="flex h-full flex-col rounded-2xl border border-[#E2D0B0] bg-white p-6">
              <div className="flex text-[#C4963B]" aria-label={`Rated ${r.rating} out of 5`}>
                <span aria-hidden="true">{"★★★★★".slice(0, r.rating)}</span>
                <span aria-hidden="true" className="text-[#E2D0B0]">{"★★★★★".slice(r.rating)}</span>
              </div>
              <h3 className="mt-3 font-serif font-bold text-[#1B2D1B]">{r.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">&ldquo;{r.body}&rdquo;</p>
              <div className="mt-4 flex items-center gap-3">
                <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1B2D1B] text-xs font-bold text-white">
                  {initials(r.name)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1B2D1B]">{r.name}</p>
                  <p className="text-xs text-gray-500">
                    {r.city}
                    {r.style ? ` · ${r.style}` : ""}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
