import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Про магазин — Smart Catalog",
  description:
    "Smart Catalog — навчальний демонстраційний каталог товарів для зручного робочого місця. Реальні замовлення та оплата не приймаються.",
};

export default function AboutPage() {
  return (
    <main>
      <h1>Про магазин</h1>
      <p className="lede">
        Smart Catalog — демонстраційний магазин товарів для зручного робочого
        місця.
      </p>
      <p className="lede">
        Це навчальний каталог. Реальні замовлення й оплата не приймаються.
      </p>
    </main>
  );
}
