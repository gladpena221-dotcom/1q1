import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Catalog",
  description: "Демонстраційний каталог товарів для робочого столу.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <body>
        <nav className="site-nav" aria-label="Розділи сайту">
          <Link href="/">Каталог</Link>
          <Link href="/about">Про магазин</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
