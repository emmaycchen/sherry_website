export type FoodTour = {
  name: string;
  description: string;
  photo: string;
  photoAlt: string;
  href: string;
};

export const foodTours: FoodTour[] = [
  {
    name: "Neon Nights: Ningxia",
    description:
      "Often called the “stomach of Taipei”, Ningxia is a compact, food-focused gem of Taipei’s Datong district.",
    photo: "/img/elise.jpg",
    photoAlt: "Girl making a peace sign behind steamers of dumplings",
    href: "/food-tour/ningxia",
  },
  {
    name: "Ximen Urban Indulgence",
    description:
      "Also known as the “Harajuku of Taipei”, Ximen offers Taiwanese street food, comfort classics and trendy treats. The area comes alive especially at night so it’s the perfect place for grazing and people watching.",
    photo: "/img/foodstand.jpg",
    photoAlt: "Vendors at a street food stall selling fried taro and sweet potato balls",
    href: "/food-tour/ximen",
  },
  {
    name: "Flavors of Dadaocheng",
    description:
      "Discover Taipei’s oldest district centered around historic Dihua street as it is the perfect blend of 19th century architecture and a very vibrant food scene.",
    photo: "/img/eat.jpg",
    photoAlt: "Group of guests smiling around a table with drinks and snacks",
    href: "/food-tour/dadaocheng",
  },
];
