export type MenuItem = {
  name: string;
  category: string;
  priceUZS: number;
  prepMinutes: number;
  description: string;
  photo: number;
};
export const dishes: MenuItem[] = [
  {
    name: "Plov",
    category: "Mains",
    priceUZS: 45000,
    prepMinutes: 60,
    description: "Slow-cooked rice with beef, yellow carrots and cumin.",
    photo: require("../assets/plov.jpg"),
  },
  {
    name: "Garden salad",
    category: "Sides",
    priceUZS: 18000,
    prepMinutes: 10,
    description: "Fresh greens and seasonal vegetables with a light dressing.",
    photo: require("../assets/salad.jpg"),
  },
];
export function money(n: number) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " UZS";
}
