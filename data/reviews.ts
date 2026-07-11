export interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  title: string;
  body: string;
  style?: string;
}

/**
 * Seeded customer reviews — a typed fallback until a real review source is
 * connected. Replace with genuine customer reviews before launch; these are not
 * emitted as AggregateRating structured data.
 */
export const reviews: Review[] = [
  {
    id: "r-1",
    name: "Imran K.",
    city: "Lahore",
    rating: 5,
    title: "Exactly as described",
    body: "Ordered the black Norozi for a wedding. The leather and finish are genuinely premium and it turned heads. Cash on delivery made it easy.",
    style: "Norozi",
  },
  {
    id: "r-2",
    name: "Fahad R.",
    city: "Karachi",
    rating: 5,
    title: "Comfortable from day one",
    body: "My Kaptaan double-sole broke in within a couple of wears and now moulds to my foot. Sturdy stitching — you can feel the handwork.",
    style: "Kaptaan",
  },
  {
    id: "r-3",
    name: "Bilal A.",
    city: "Peshawar",
    rating: 5,
    title: "The real Charsadda",
    body: "I'm from KPK and know what a proper Gol T should feel like. The tyre sole and leather are the real thing. Wears them daily to the bazaar.",
    style: "Charsadda",
  },
  {
    id: "r-4",
    name: "Usman T.",
    city: "Islamabad",
    rating: 4,
    title: "Great value",
    body: "The classic Kheri is my first Peshawari chappal and a perfect starter. Delivery to Islamabad took four days and it arrived well boxed.",
    style: "Classic",
  },
  {
    id: "r-5",
    name: "Saad M.",
    city: "Rawalpindi",
    rating: 5,
    title: "Fits wide feet well",
    body: "The Quetta broad cut is roomy and finally comfortable for my wider feet. Quality finishing and the colour is exactly like the photos.",
    style: "Quetta",
  },
  {
    id: "r-6",
    name: "Hamza S.",
    city: "Faisalabad",
    rating: 5,
    title: "Beautiful craftsmanship",
    body: "The woven Panjedar front is stunning up close — clearly made by hand. Got compliments at Eid. Will be ordering another colour.",
    style: "Panjedar",
  },
];

export function getReviews(): Review[] {
  return reviews;
}

export function getReviewStats(): { average: number; count: number } {
  const count = reviews.length;
  const average = count === 0 ? 0 : reviews.reduce((sum, r) => sum + r.rating, 0) / count;
  return { average: Math.round(average * 10) / 10, count };
}
