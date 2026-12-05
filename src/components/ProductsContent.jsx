"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { DataContext } from "@/context/DataContext";
import { categories, colors } from "@/data/productsList";

const categoryGroups = {
  "Women's Fashion": [
    "womens-bags",
    "womens-dresses",
    "womens-jewellery",
    "womens-shoes",
    "womens-watches",
  ],
  "Men's Fashion": ["mens-shirts", "mens-shoes", "mens-watches"],
  Electronics: ["laptops", "mobile-accessories", "smartphones", "tablets"],
  "Home & Lifestyle": ["furniture", "home-decoration", "kitchen-accessories"],
  Medicine: [],
  "Sports & Outdoor": ["sports-accessories"],
  "Baby's & Toys": [],
  "Groceries & Pets": ["groceries"],
  "Health & Beauty": ["beauty", "fragrances", "skin-care"],
};

export default function ProductsContent() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeColor, setActiveColor] = useState("All");
  const [pageSize, setPageSize] = useState(6);
  const [currentPage, setCurrentPage] = useState(1);

  const { data, loading, error } = useContext(DataContext);
  const hasColorData = data.some((product) => product.color);

  const visibleProducts = data
    .filter(
      (product) =>
        (activeCategory === "All" ||
          categoryGroups[activeCategory]?.includes(product.category)) &&
        (activeColor === "All" ||
          !hasColorData ||
          product.color === activeColor),
    );
  const pageCount = Math.max(1, Math.ceil(visibleProducts.length / pageSize));
  const page = Math.min(currentPage, pageCount);
  const paginatedProducts = visibleProducts.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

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
        <aside aria-label="Product filters" className="grid gap-8 sm:grid-cols-2 md:block">
          <section>
            <h1 className="mb-4 text-sm font-semibold">Shop by Category</h1>
            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    aria-pressed={activeCategory === category}
                    onClick={() => {
                      setCurrentPage(1);
                      setActiveCategory(
                        activeCategory === category ? "All" : category,
                      );
                    }}
                    className={`text-left text-xs transition-colors hover:text-[#DB4444] ${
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
            <h2 className="mb-4 text-sm font-semibold">Shop by Color</h2>
            <ul className="space-y-3">
              {colors.map((color) => (
                <li key={color.id}>
                  <button
                    type="button"
                    aria-pressed={activeColor === color.id}
                    onClick={() => {
                      setCurrentPage(1);
                      setActiveColor(activeColor === color.id ? "All" : color.id);
                    }}
                    className={`flex items-center gap-2 text-xs transition-colors hover:text-[#DB4444] ${
                      activeColor === color.id
                        ? "font-medium text-[#DB4444]"
                        : "text-black/70"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full border border-black/10"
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
          <div className="mb-6 flex justify-end">
            <label className="flex items-center gap-3 text-xs">
              <span>Show:</span>
              <select
                value={pageSize}
                onChange={(event) => {
                  setPageSize(Number(event.target.value));
                  setCurrentPage(1);
                }}
                className="rounded border border-black/20 bg-white px-3 py-2 outline-none focus:border-black"
              >
                <option value={6}>6</option>
                <option value={9}>9</option>
                <option value={12}>12</option>
              </select>
            </label>
          </div>

          {loading ? (
            <p className="rounded bg-[#F5F5F5] p-6 text-sm text-black/60" role="status">
              Loading products...
            </p>
          ) : error ? (
            <p className="rounded bg-[#F5F5F5] p-6 text-sm text-red-600" role="alert">
              {error}
            </p>
          ) : visibleProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-3 md:gap-x-5">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="rounded bg-[#F5F5F5] p-6 text-sm text-black/60">
              No products found with these filters.
            </p>
          )}

          {!loading && !error && pageCount > 1 && (
            <nav aria-label="Product pages" className="mt-10 flex flex-wrap justify-start gap-4 sm:gap-5">
              {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                (pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    aria-label={`Go to page ${pageNumber}`}
                    aria-current={pageNumber === page ? "page" : undefined}
                    onClick={() => setCurrentPage(pageNumber)}
                    className={`flex h-9 w-9 items-center justify-center rounded-none bg-black text-sm font-medium text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444] sm:h-10 sm:w-10 ${
                      pageNumber === page
                        ? "ring-2 ring-[#DB4444] ring-offset-2"
                        : ""
                    }`}
                  >
                    {pageNumber}
                  </button>
                ),
              )}
            </nav>
          )}
        </section>
      </div>
    </main>
  );
}
