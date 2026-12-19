// Automatically loads all food photographs placed in src/assets/food/
const foodImagesGlob = import.meta.glob(
  "../assets/food/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" }
);

function findFoodImage(slug) {
  const entry = Object.entries(foodImagesGlob).find(([path]) =>
    path.toLowerCase().includes(slug.toLowerCase())
  );
  return entry ? entry[1] : null;
}

export const FOOD_IMAGES = {
  heroBiryani: findFoodImage("hero-biryani"),
  chickenDumBiryani: findFoodImage("chicken-dum-biryani"),
  specialChickenBiryani: findFoodImage("special-chicken-biryani"),
  chickenRoastBiryani: findFoodImage("chicken-roast-biryani"),
  lollipopBiryani: findFoodImage("lollipop-biryani"),
  muttonBiryani: findFoodImage("mutton-biryani"),
  prawnsBiryani: findFoodImage("prawns-biryani"),
  eggBiryani: findFoodImage("egg-biryani"),
  paneerSpecialBiryani: findFoodImage("paneer-special-biryani"),
  babycornSpecialBiryani: findFoodImage("babycorn-special-biryani"),
  mushroomSpecialBiryani: findFoodImage("mushroom-special-biryani"),
  vegDumBiryani: findFoodImage("veg-dum-biryani"),
  paneer65: findFoodImage("paneer-65"),
  gobi65: findFoodImage("gobi-65"),
};

export const MENU_CATEGORIES = [
  "All",
  "Non-Veg Biryani",
  "Veg Biryani",
  "Veg Starters",
];

// Authoritative menu data from the supplied printed menu photograph.
// Do not invent unverified items or prices.
export const MENU_ITEMS = [
  // NON-VEG BIRYANI
  {
    id: "chicken-dum-biryani",
    name: "Chicken Dum Biryani",
    category: "Non-Veg Biryani",
    price: 190,
    isVeg: false,
    popular: true,
    image: FOOD_IMAGES.chickenDumBiryani,
    description:
      "Fragrant long-grain basmati rice slow-cooked on dum with tender, spiced chicken, caramelized onions, and aromatic herbs.",
  },
  {
    id: "special-chicken-biryani",
    name: "Special Chicken Biryani",
    category: "Non-Veg Biryani",
    price: 240,
    isVeg: false,
    popular: true,
    image: FOOD_IMAGES.specialChickenBiryani,
    description:
      "A generous signature portion combining aromatic biryani rice with rich, flavour-packed special chicken masala.",
  },
  {
    id: "roast-biryani",
    name: "Roast Biryani",
    popularTitle: "Chicken Roast Biryani",
    category: "Non-Veg Biryani",
    price: 220,
    isVeg: false,
    popular: true,
    image: FOOD_IMAGES.chickenRoastBiryani,
    description:
      "Spiced biryani rice topped with flavourful, roasted chicken tossed with curry leaves and signature house spices.",
  },
  {
    id: "lolly-pop-biryani",
    name: "Lolly Pop Biryani",
    popularTitle: "Chicken Lollipop Biryani",
    category: "Non-Veg Biryani",
    price: 250,
    isVeg: false,
    popular: true,
    image: FOOD_IMAGES.lollipopBiryani,
    description:
      "Aromatic biryani paired with crispy, saucy chicken lollipops for an indulgent, crowd-pleasing meal.",
  },
  {
    id: "mutton-biryani",
    name: "Mutton Biryani",
    category: "Non-Veg Biryani",
    price: 350,
    isVeg: false,
    popular: true,
    image: FOOD_IMAGES.muttonBiryani,
    description:
      "Slow-cooked tender mutton layered with saffron-kissed basmati rice and warm whole spices.",
  },
  {
    id: "prawns-biryani",
    name: "Prawns Biryani",
    category: "Non-Veg Biryani",
    price: 320,
    isVeg: false,
    popular: false,
    image: FOOD_IMAGES.prawnsBiryani,
    description:
      "Juicy spiced prawns folded into fragrant basmati biryani rice with coastal-inspired aromatics.",
  },
  {
    id: "egg-biryani",
    name: "Egg Biryani",
    category: "Non-Veg Biryani",
    price: 150,
    isVeg: false,
    popular: false,
    image: FOOD_IMAGES.eggBiryani,
    description:
      "Comforting spiced biryani served with golden-roasted boiled eggs, crispy onions, and herbs.",
  },

  // VEG BIRYANI
  {
    id: "paneer-special-biryani",
    name: "Paneer Special Biryani",
    category: "Veg Biryani",
    price: 210,
    isVeg: true,
    popular: true,
    image: FOOD_IMAGES.paneerSpecialBiryani,
    description:
      "Soft paneer cubes simmered in rich house spices and layered with fragrant basmati rice.",
  },
  {
    id: "babycorn-special-biryani",
    name: "Babycorn Special Biryani",
    category: "Veg Biryani",
    price: 220,
    isVeg: true,
    popular: false,
    image: FOOD_IMAGES.babycornSpecialBiryani,
    description:
      "Crisp baby corn tossed in aromatic masala and served over flavourful special biryani rice.",
  },
  {
    id: "mushroom-special-biryani",
    name: "Mushroom Special Biryani",
    category: "Veg Biryani",
    price: 220,
    isVeg: true,
    popular: false,
    image: FOOD_IMAGES.mushroomSpecialBiryani,
    description:
      "Tender mushrooms cooked with whole spices and layered into steaming, fragrant biryani rice.",
  },
  {
    id: "veg-dum-biryani",
    name: "Veg Dum Biryani",
    category: "Veg Biryani",
    price: 190,
    isVeg: true,
    popular: false,
    image: FOOD_IMAGES.vegDumBiryani,
    description:
      "Classic vegetable dum biryani infused with mint, coriander, saffron notes, and warm spices.",
  },

  // VEG STARTERS
  {
    id: "paneer-65",
    name: "Paneer 65",
    category: "Veg Starters",
    price: 180,
    isVeg: true,
    popular: true,
    image: FOOD_IMAGES.paneer65,
    description:
      "Crispy golden paneer bites tossed in spicy South Indian 65 seasoning with curry leaves.",
  },
  {
    id: "mushroom-65",
    name: "Mushroom 65",
    category: "Veg Starters",
    price: 180,
    isVeg: true,
    popular: false,
    image: findFoodImage("mushroom-65"),
    description:
      "Lightly battered mushrooms fried crisp and finished with aromatic curry leaves and spice.",
  },
  {
    id: "baby-corn-65",
    name: "Baby Corn 65",
    category: "Veg Starters",
    price: 190,
    isVeg: true,
    popular: false,
    image: findFoodImage("baby-corn-65"),
    description:
      "Crunchy baby corn florets tossed in classic tangy-spicy 65 masala.",
  },
  {
    id: "paneer-manchurian",
    name: "Paneer Manchurian",
    category: "Veg Starters",
    price: 210,
    isVeg: true,
    popular: false,
    image: findFoodImage("paneer-manchurian"),
    description:
      "Tender paneer cubes wok-tossed in a savoury garlic, soy, and spring-onion Manchurian glaze.",
  },
  {
    id: "paneer-majestic",
    name: "Paneer Majestic",
    category: "Veg Starters",
    price: 240,
    isVeg: true,
    popular: false,
    image: findFoodImage("paneer-majestic"),
    description:
      "Strips of soft paneer coated in spiced batter and tossed in a creamy, herb-infused Hyderabadi sauce.",
  },
  {
    id: "mushroom-manchurian",
    name: "Mushroom Manchurian",
    category: "Veg Starters",
    price: 210,
    isVeg: true,
    popular: false,
    image: findFoodImage("mushroom-manchurian"),
    description:
      "Crisp mushroom bites glazed in an aromatic ginger-garlic Indo-Chinese Manchurian sauce.",
  },
  {
    id: "gobi-65",
    name: "Gobi 65",
    category: "Veg Starters",
    price: 150,
    isVeg: true,
    popular: true,
    image: FOOD_IMAGES.gobi65,
    description:
      "Crispy cauliflower florets coated in bold spices and tempered with fresh curry leaves.",
  },
  {
    id: "gobi-manchurian",
    name: "Gobi Manchurian",
    category: "Veg Starters",
    price: 120,
    isVeg: true,
    popular: false,
    image: findFoodImage("gobi-manchurian"),
    description:
      "An all-time favourite starter of crispy cauliflower florets tossed in savoury Manchurian sauce.",
  },
  {
    id: "baby-corn-manchuriya",
    name: "Baby Corn Manchuriya",
    category: "Veg Starters",
    price: 210,
    isVeg: true,
    popular: false,
    image: findFoodImage("baby-corn-manchuriya"),
    description:
      "Golden-fried baby corn wok-tossed with garlic, bell notes, and rich Manchurian sauce.",
  },
  {
    id: "baby-corn-pepper-fry",
    name: "Baby Corn Pepper Fry",
    category: "Veg Starters",
    price: 210,
    isVeg: true,
    popular: false,
    image: findFoodImage("baby-corn-pepper-fry"),
    description:
      "Crisp baby corn stir-fried with freshly cracked black pepper, onions, and curry leaves.",
  },
  {
    id: "baby-corn-kothimeera-bullets",
    name: "Baby Corn Kothimeera Bullets",
    category: "Veg Starters",
    price: 220,
    isVeg: true,
    popular: false,
    image: findFoodImage("baby-corn-kothimeera-bullets"),
    description:
      "House-style crispy baby corn starter finished with fresh coriander (kothimeera) and green chilli aromatics.",
  },
  {
    id: "mushroom-chilli",
    name: "Mushroom Chilli",
    category: "Veg Starters",
    price: 220,
    isVeg: true,
    popular: false,
    image: findFoodImage("mushroom-chilli"),
    description:
      "Wok-tossed mushrooms with crunchy capsicum, onions, green chillies, and bold chilli sauce.",
  },
  {
    id: "paneer-chilli",
    name: "Paneer Chilli",
    category: "Veg Starters",
    price: 220,
    isVeg: true,
    popular: false,
    image: findFoodImage("paneer-chilli"),
    description:
      "Soft paneer cubes tossed at high heat with onions, peppers, and a tangy chilli-garlic glaze.",
  },
];

export const POPULAR_DISH_IDS = [
  "chicken-dum-biryani",
  "special-chicken-biryani",
  "roast-biryani",
  "lolly-pop-biryani",
  "mutton-biryani",
  "paneer-special-biryani",
  "gobi-65",
  "paneer-65",
];

export const POPULAR_DISHES = POPULAR_DISH_IDS.map((id) => {
  const dish = MENU_ITEMS.find((item) => item.id === id);
  return dish
    ? {
        ...dish,
        displayName: dish.popularTitle || dish.name,
      }
    : null;
}).filter(Boolean);
