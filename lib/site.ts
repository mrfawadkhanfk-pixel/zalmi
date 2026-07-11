// Central brand facts. Edit these in ONE place — every section reads from here.
export const site = {
  name: "Zalmi & Sons",
  tagline: "Peshawari Heritage Chappals",
  since: 2015,
  url: "https://zalmiandsons.pk",
  email: "care@zalmiandsons.pk",
  phone: "+92 311 2956100",
  phoneDisplay: "0311 ZALMI 00",
  // WhatsApp number in international digits (no +, spaces or dashes).
  whatsapp: "923112956100",
  socials: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
    facebook: "https://facebook.com/",
  },
  // Days a wrong-size pair can be exchanged.
  exchangeDays: 7,
  // Dispatch + delivery windows shown across the site.
  dispatchHours: "24–48",
  deliveryDays: "3–5",
  cities: [
    "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Peshawar",
    "Faisalabad", "Multan", "Quetta", "Hyderabad", "Sialkot",
    "Gujranwala", "Abbottabad", "Mardan", "Swat",
  ],
  provinces: [
    "Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan",
    "Azad Kashmir", "Gilgit-Baltistan",
  ],
} as const;

/**
 * Physical store / LocalBusiness details.
 *
 * These are intentionally null until confirmed. LocalBusiness JSON-LD and the
 * store address block only render when the required fields are filled in.
 * Do NOT invent an address — replace the nulls with real values before launch.
 */
export const storeInfo: {
  hasPhysicalStore: boolean;
  streetAddress: string | null;
  city: string | null;
  region: string | null;
  postalCode: string | null;
  country: string;
  mapUrl: string | null;
  openingHours: { days: string; hours: string }[] | null;
} = {
  hasPhysicalStore: false,
  streetAddress: null,
  city: null,
  region: null,
  postalCode: null,
  country: "Pakistan",
  mapUrl: null,
  openingHours: null,
};
