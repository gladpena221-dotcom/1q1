"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types/product";

const allCategories = "all";

type PriceSort = "default" | "price-asc" | "price-desc";

function isPriceSort(value: string): value is PriceSort {
  return value === "default" || value === "price-asc" || value === "price-desc";
}

function sortByPrice(products: Product[], sort: PriceSort) {
  if (sort === "default") {
    return products;
  }

  const sorted = [...products];
  sorted.sort((left, right) =>
    sort === "price-asc" ? left.price - right.price : right.price - left.price,
  );
  return sorted;
}

function matchesName(name: string, query: string) {
  const normalizedQuery = query.trim().toLocaleLowerCase("uk");
  return name.toLocaleLowerCase("uk").includes(normalizedQuery);
}

export function Catalog({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(allCategories);
  const [sort, setSort] = useState<PriceSort>("default");

  const categories = useMemo(() => {
    const unique = new Set(products.map((product) => product.category));
    return [...unique];
  }, [products]);

  function resetFilters() {
    setQuery("");
    setCategory(allCategories);
    setSort("default");
  }

  const visibleProducts = sortByPrice(
    products.filter((product) => {
      const nameMatches = matchesName(product.name, query);
      const categoryMatches =
        category === allCategories || product.category === category;
      return nameMatches && categoryMatches;
    }),
    sort,
  );

  return (
    <section className="catalog" aria-labelledby="catalog-heading">
      <h1 id="catalog-heading">Smart Catalog</h1>
      <p className="lede">Демонстраційний каталог товарів для робочого столу.</p>

      <form
        className="filters"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <div className="field">
          <label htmlFor="product-search">Пошук за назвою</label>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Наприклад, лампа"
            autoComplete="off"
          />
        </div>
        <div className="field">
          <label htmlFor="product-category">Категорія</label>
          <select
            id="product-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value={allCategories}>Усі категорії</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="product-sort">Сортування</label>
          <select
            id="product-sort"
            value={sort}
            onChange={(event) => {
              const value = event.target.value;
              if (isPriceSort(value)) {
                setSort(value);
              }
            }}
          >
            <option value="default">За замовчуванням</option>
            <option value="price-asc">Від дешевих до дорогих</option>
            <option value="price-desc">Від дорогих до дешевих</option>
          </select>
        </div>
        <div className="field field-action">
          <button type="button" className="reset-filters" onClick={resetFilters}>
            Скинути фільтри
          </button>
        </div>
      </form>

      <p className="result-count" aria-live="polite">
        Знайдено товарів: {visibleProducts.length}
      </p>

      {visibleProducts.length === 0 ? (
        <p className="empty" role="status">
          Товарів не знайдено
        </p>
      ) : (
        <ul className="product-grid">
          {visibleProducts.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
