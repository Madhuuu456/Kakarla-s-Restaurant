// Automatically loads any real restaurant photographs placed in src/assets/restaurant/
// without triggering 404 console errors when the files are not yet added.
const restaurantImagesGlob = import.meta.glob(
  "../assets/restaurant/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" }
);

function findRestaurantImage(slug) {
  const entry = Object.entries(restaurantImagesGlob).find(([path]) =>
    path.toLowerCase().includes(slug.toLowerCase())
  );
  return entry ? entry[1] : null;
}

export const RESTAURANT_SPACE_PHOTOS = [
  {
    id: "outdoor-seating",
    title: "Outdoor Seating Area",
    category: "Outdoor Dining",
    description:
      "Open-air seating designed for relaxed evening meals, casual conversations, and fresh air along Nandikotkur Road.",
    expectedFilename: "outdoor-seating.jpg",
    src: findRestaurantImage("outdoor-seating"),
    aspect: "tall",
  },
  {
    id: "interior-chairs",
    title: "Air-Conditioned Dining Interior",
    category: "Restaurant Interior",
    description:
      "Clean, inviting indoor dining space featuring vibrant orange and white seating arranged for families, couples, and groups.",
    expectedFilename: "interior-chairs.jpg",
    src: findRestaurantImage("interior-chairs"),
    aspect: "wide",
  },
  {
    id: "exterior-signage",
    title: "Restaurant Exterior & Signage",
    category: "Restaurant Ambience",
    description:
      "Clear roadside storefront on Nandikotkur Road with dedicated parking access for convenient arrival.",
    expectedFilename: "exterior-signage.jpg",
    src: findRestaurantImage("exterior-signage"),
    aspect: "standard",
  },
  {
    id: "branding-board",
    title: "Kakarla's Kitchen Branding Board",
    category: "Restaurant Ambience",
    description:
      "Distinctive Kakarla's Kitchen signage welcoming guests throughout the day from 6:00 AM to 11:00 PM.",
    expectedFilename: "branding-board.jpg",
    src: findRestaurantImage("branding-board"),
    aspect: "standard",
  },
  {
    id: "night-lighting",
    title: "Evening & Night Ambience",
    category: "Restaurant Ambience",
    description:
      "Warm evening lighting creating a peaceful, comfortable dining vibe for late dinners and weekend outings.",
    expectedFilename: "night-lighting.jpg",
    src: findRestaurantImage("night-lighting"),
    aspect: "tall",
  },
  {
    id: "surroundings",
    title: "Restaurant Surroundings & Parking",
    category: "Outdoor Dining",
    description:
      "Spacious surroundings in Kalluru, Kurnool with convenient parking for families and travellers.",
    expectedFilename: "surroundings.jpg",
    src: findRestaurantImage("surroundings"),
    aspect: "wide",
  },
  {
    id: "printed-menu",
    title: "In-House Printed Menu",
    category: "Restaurant Interior",
    description:
      "Our printed dining menu featuring signature biryanis and vegetarian starters.",
    expectedFilename: "printed-menu.jpg",
    src: findRestaurantImage("printed-menu"),
    aspect: "standard",
  },
];
