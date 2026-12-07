import type { Product } from "@/types/product";

const priceFormatter = new Intl.NumberFormat("uk-UA", {
  style: "currency",
  currency: "UAH",
  maximumFractionDigits: 0,
});

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <p className="card-category">{product.category}</p>
      <h2>{product.name}</h2>
      <p className="card-price">{priceFormatter.format(product.price)}</p>
      <p className={product.inStock ? "stock in-stock" : "stock out-of-stock"}>
        {product.inStock ? "В наявності" : "Немає в наявності"}
      </p>
    </article>
  );
}
