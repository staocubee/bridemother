"use client";

import { useState } from "react";
import { type Product } from "@/lib/catalogue";
import { categoryLabel, type Category } from "@/lib/content";
import { ProductCard } from "./ProductCard";

export function ShopGrid({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? products : products.filter((p) => p.category === filter);
  const options = [{ id: "all", label: "All" }, ...categories];

  return (
    <>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = option.id === filter;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-soft hover:border-ink hover:text-ink"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-ink-soft" aria-live="polite">
        {shown.length} {shown.length === 1 ? "piece" : "pieces"}
      </p>

      <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} category={categoryLabel(categories, product.category)} />
          </li>
        ))}
      </ul>
    </>
  );
}
