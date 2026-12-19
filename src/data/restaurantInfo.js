export const RESTAURANT_INFO = {
  name: "Kakarla's Kitchen",
  tagline: "Good Food. Great Moments. Every Visit.",
  altHeadline: "Bringing People Together, One Delicious Meal at a Time.",
  category: "Restaurant",
  city: "Kurnool, Andhra Pradesh",
  address:
    "87/1366-19, Nandikotkur Rd, Maruthi Nagar, Sanath Nagar, Madhavi Nagar, Kalluru, Andhra Pradesh 518002",
  shortAddress: "Nandikotkur Rd, Kalluru, Kurnool, AP 518002",
  phoneDisplay: "+91 8247338033",
  phoneHref: "tel:+918247338033",
  whatsappNumber: "918247338033",
  whatsappHref: "https://wa.me/918247338033",
  mapsHref: "https://maps.app.goo.gl/Acv4AQinRUiA6w36A?g_st=ic",
  rating: "4.5",
  ratingOutOf: "5",
  hours: "Every day, 6:00 AM – 11:00 PM",
  shortHours: "6:00 AM – 11:00 PM (Daily)",
  features: [
    "Parking available",
    "Air-conditioned dining",
    "Online booking",
    "Indoor and outdoor seating",
  ],
  reviewThemes: [
    {
      title: "Delicious Biryani",
      detail:
        "Guests consistently highlight the flavour-packed, aromatic biryanis prepared fresh every day.",
    },
    {
      title: "Tasty Tea",
      detail:
        "A favourite stop for comforting, flavourful tea alongside snacks or after a hearty meal.",
    },
    {
      title: "Enjoyable Mini Biryani Options",
      detail:
        "Appreciated by solo diners, students, and travellers looking for a convenient, satisfying portion.",
    },
    {
      title: "Good Vibes & Peaceful Dining",
      detail:
        "Known for a calm, welcoming atmosphere suited to families, couples, and friendly catch-ups.",
    },
  ],
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildDishWhatsAppUrl(dishName, price) {
  const priceText = price ? ` (₹${price})` : "";
  const message = `Hello Kakarla's Kitchen! I would like to enquire / order: ${dishName}${priceText}. Please let me know availability.`;
  return buildWhatsAppUrl(message);
}

export function buildBookingWhatsAppUrl({
  name,
  phone,
  date,
  time,
  guests,
  requests,
}) {
  const lines = [
    "Hello Kakarla's Kitchen! I would like to request a table reservation.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Date: ${date}`,
    `Preferred Time: ${time}`,
    `Number of Guests: ${guests}`,
    requests ? `Special Requests: ${requests}` : null,
    "",
    "Please confirm availability for this booking request. Thank you!",
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join("\n"));
}
