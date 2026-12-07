"use client";

import { useState } from "react";
import { categories, type CategoryId, type Product } from "@/lib/catalogue";
import { ProductCard } from "./ProductCard";

type Filter = CategoryId | "all";

export function ShopGrid({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? products : products.filter((p) => p.category === filter);
  const options: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...categories];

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
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </>
  );
}
