import { Catalog } from "@/components/Catalog";
import { products } from "@/data/products";

export default function Home() {
  return (
    <main>
      <Catalog products={products} />
    </main>
  );
}
