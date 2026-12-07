import type { Product } from "@/types/product";

function formatPrice(price: number) {
  const digits = String(Math.round(price));
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${grouped} грн`;
}

function discountedPrice(product: Product) {
  if (product.oldPrice !== undefined && product.oldPrice > product.price) {
    return product.oldPrice;
  }
  return null;
}

export function ProductCard({ product }: { product: Product }) {
  const previousPrice = discountedPrice(product);

  return (
    <article className="card">
      <p className="card-category">{product.category}</p>
      {previousPrice !== null ? <p className="sale-badge">Акція</p> : null}
      <h2>{product.name}</h2>
      <p className="card-price">
        {previousPrice !== null ? (
          <s className="old-price">{formatPrice(previousPrice)}</s>
        ) : null}
        <span>{formatPrice(product.price)}</span>
      </p>
      <p className={product.inStock ? "stock in-stock" : "stock out-of-stock"}>
        {product.inStock ? "В наявності" : "Немає в наявності"}
      </p>
    </article>
  );
}
