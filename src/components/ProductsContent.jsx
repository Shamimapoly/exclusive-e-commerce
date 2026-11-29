"use client";

import { useState } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { categories, colors, productsList } from "@/data/productsList";

export default function ProductsContent({ products = productsList }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeColor, setActiveColor] = useState("All");
  const [sortOrder, setSortOrder] = useState("featured");

  const visibleProducts = products
    .filter(
      (product) =>
        (activeCategory === "All" || product.category === activeCategory) &&
        (activeColor === "All" || product.color === activeColor),
    )
    .sort((a, b) => {
      if (sortOrder === "price-low") return a.price - b.price;
      if (sortOrder === "price-high") return b.price - a.price;
      return 0;
    });

  return (
    <main className="mx-auto w-full max-w-[1170px] flex-1 px-4 pb-16 pt-10 md:pb-20 md:pt-12">
      <nav aria-label="Breadcrumb" className="mb-10 text-sm text-black/50">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <span className="text-black">Shop</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-8 lg:gap-12">
        <aside aria-label="Product filters" className="grid gap-8 sm:grid-cols-2 md:block md:border-r md:border-black/10 md:pr-6">
          <section>
            <h1 className="mb-4 text-lg font-semibold">Shop by Category</h1>
            <ul className="space-y-3">
              <li>
                <button
                  type="button"
                  aria-pressed={activeCategory === "All"}
                  onClick={() => setActiveCategory("All")}
                  className={`text-left text-sm transition-colors hover:text-[#DB4444] ${
                    activeCategory === "All"
                      ? "font-medium text-[#DB4444]"
                      : "text-black/80"
                  }`}
                >
                  All Products
                </button>
              </li>
              {categories.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    aria-pressed={activeCategory === category}
                    onClick={() =>
                      setActiveCategory(
                        activeCategory === category ? "All" : category,
                      )
                    }
                    className={`text-left text-sm transition-colors hover:text-[#DB4444] ${
                      activeCategory === category
                        ? "font-medium text-[#DB4444]"
                        : "text-black/80"
                    }`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="mb-4 text-lg font-semibold">Shop by Color</h2>
            <ul className="space-y-3">
              <li>
                <button
                  type="button"
                  aria-pressed={activeColor === "All"}
                  onClick={() => setActiveColor("All")}
                  className={`flex items-center gap-2 text-sm transition-colors hover:text-[#DB4444] ${
                    activeColor === "All" ? "font-medium text-[#DB4444]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rounded-full border border-black/20 bg-white"
                  />
                  All Colors
                </button>
              </li>
              {colors.map((color) => (
                <li key={color.id}>
                  <button
                    type="button"
                    aria-pressed={activeColor === color.id}
                    onClick={() =>
                      setActiveColor(activeColor === color.id ? "All" : color.id)
                    }
                    className={`flex items-center gap-2 text-sm transition-colors hover:text-[#DB4444] ${
                      activeColor === color.id
                        ? "font-medium text-[#DB4444]"
                        : "text-black/70"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full border border-black/10"
                      style={{ backgroundColor: color.hex }}
                    />
                    {color.label}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </aside>

        <section aria-label="Products">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-black/60" aria-live="polite">
              Showing {visibleProducts.length}{" "}
              {visibleProducts.length === 1 ? "product" : "products"}
            </p>
            <label className="flex items-center gap-3 text-sm">
              <span>Sort by:</span>
              <select
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
                className="rounded border border-black/20 bg-white px-3 py-2 outline-none focus:border-black"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </label>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-[30px]">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="rounded bg-[#F5F5F5] p-6 text-sm text-black/60">
              No products found in this category.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
