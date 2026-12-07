import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "monitor-27",
    name: "Монітор 27 дюймів",
    price: 12990,
    oldPrice: 14990,
    category: "Монітори",
    inStock: true,
  },
  {
    id: "keyboard",
    name: "Механічна клавіатура",
    price: 3490,
    oldPrice: 4290,
    category: "Периферія",
    inStock: true,
  },
  {
    id: "mouse",
    name: "Бездротова миша",
    price: 1190,
    category: "Периферія",
    inStock: false,
  },
  {
    id: "lamp",
    name: "Настільна лампа",
    price: 890,
    category: "Освітлення",
    inStock: true,
  },
  {
    id: "stand",
    name: "Підставка для ноутбука",
    price: 1590,
    category: "Аксесуари",
    inStock: true,
  },
  {
    id: "webcam",
    name: "Вебкамера Full HD",
    price: 2190,
    category: "Периферія",
    inStock: true,
  },
  {
    id: "headset",
    name: "Навушники з мікрофоном",
    price: 2790,
    category: "Аудіо",
    inStock: false,
  },
  {
    id: "mat",
    name: "Килимок для миші",
    price: 390,
    oldPrice: 590,
    category: "Аксесуари",
    inStock: true,
  },
];
