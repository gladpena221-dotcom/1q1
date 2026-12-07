import type { Product } from "@/types/product";

function formatPrice(price: number) {
  const digits = String(Math.round(price));
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${grouped} грн`;
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <p className="card-category">{product.category}</p>
      <h2>{product.name}</h2>
      <p className="card-price">{formatPrice(product.price)}</p>
      <p className={product.inStock ? "stock in-stock" : "stock out-of-stock"}>
        {product.inStock ? "В наявності" : "Немає в наявності"}
      </p>
    </article>
  );
}
