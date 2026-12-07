export type ProductCategory =
  | "Монітори"
  | "Периферія"
  | "Освітлення"
  | "Аксесуари"
  | "Аудіо";

export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  category: ProductCategory;
  inStock: boolean;
}
