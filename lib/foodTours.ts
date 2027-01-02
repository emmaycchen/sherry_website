export type FoodTourSlug = "ningxia" | "ximen" | "dadaocheng";

export type FoodTour = {
  slug: FoodTourSlug;
  name: string;
  // Per person of 5 and over, in NT$.
  price: number;
  description: string;
  photo: string;
  photoAlt: string;
  href: string;
};

export const foodTours: FoodTour[] = [
  {
    slug: "ningxia",
    name: "Neon Nights: Ningxia",
    price: 3000,
    description:
      "Often called the “stomach of Taipei”, Ningxia is a compact, food-focused gem of Taipei’s Datong district.",
    photo: "/img/elise.jpg",
    photoAlt: "Girl making a peace sign behind steamers of dumplings",
    href: "/food-tour/ningxia",
  },
  {
    slug: "ximen",
    name: "Ximen Urban Indulgence",
    price: 3000,
    description:
      "Also known as the “Harajuku of Taipei”, Ximen offers Taiwanese street food, comfort classics and trendy treats. The area comes alive especially at night so it’s the perfect place for grazing and people watching.",
    photo: "/img/foodstand.jpg",
    photoAlt: "Vendors at a street food stall selling fried taro and sweet potato balls",
    href: "/food-tour/ximen",
  },
  {
    slug: "dadaocheng",
    name: "Flavors of Dadaocheng",
    price: 3000,
    description:
      "Discover Taipei’s oldest district centered around historic Dihua street as it is the perfect blend of 19th century architecture and a very vibrant food scene.",
    photo: "/img/eat.jpg",
    photoAlt: "Group of guests smiling around a table with drinks and snacks",
    href: "/food-tour/dadaocheng",
  },
];
