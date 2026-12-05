"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { DataContext } from "@/context/DataContext";

export default function WishlistPage() {
  const [hiddenRecommendationIds, setHiddenRecommendationIds] = useState([]);
  const {
    data,
    loading,
    error,
    wishlistItems,
    addToCart,
    removeFromWishlist,
  } = useContext(DataContext);

  const savedProducts = data.filter((product) =>
    wishlistItems.includes(product.id),
  );
  const recommendations = data
    .filter(
      (product) =>
        !wishlistItems.includes(product.id) &&
        !hiddenRecommendationIds.includes(product.id),
    )
    .slice(0, 4);

  function moveAllToCart() {
    savedProducts.forEach((product) => {
      addToCart(product.id);
      removeFromWishlist(product.id);
    });
  }

  function removeRecommendation(productId) {
    setHiddenRecommendationIds((currentIds) => [...currentIds, productId]);
  }

  return (
    <main className="w-full flex-1 bg-white text-black">
      <div className="mx-auto max-w-[1170px] px-4 py-10 md:py-12">
        <section aria-labelledby="wishlist-heading">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <h1 id="wishlist-heading" className="text-base font-medium">
              Wishlist ({savedProducts.length})
            </h1>
            <button
              type="button"
              onClick={moveAllToCart}
              disabled={savedProducts.length === 0 || loading || Boolean(error)}
              className="h-12 w-full rounded border border-black/40 px-8 text-sm transition-colors hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
            >
              Move All To Bag
            </button>
          </div>

          {loading ? (
            <p className="mt-8 text-sm text-black/60" role="status">
              Loading wishlist products...
            </p>
          ) : error ? (
            <p className="mt-8 text-sm text-red-600" role="alert">
              {error}
            </p>
          ) : savedProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-4 md:gap-x-[30px]">
              {savedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="wishlist"
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded border border-black/10 px-5 py-10 text-center">
              <p className="text-lg font-medium">Your wishlist is empty</p>
              <p className="mt-2 text-sm text-black/60">
                Save products you like and they will appear here.
              </p>
              <Link
                href="/product"
                className="mt-6 inline-flex h-11 items-center justify-center rounded bg-[#DB4444] px-7 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a]"
              >
                Browse Products
              </Link>
            </div>
          )}
        </section>

        <section className="mt-16 md:mt-20" aria-labelledby="recommendations-heading">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span
                className="h-10 w-5 shrink-0 rounded-[4px] bg-[#DB4444]"
                aria-hidden="true"
              />
              <h2
                id="recommendations-heading"
                className="text-base font-semibold sm:text-lg"
              >
                Just For You
              </h2>
            </div>
            <Link
              href="/product"
              className="inline-flex h-10 shrink-0 items-center rounded border border-black/40 px-5 text-sm transition-colors hover:bg-black hover:text-white"
            >
              See All
            </Link>
          </div>

          {!loading && !error && (
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-4 md:gap-x-[30px]">
              {recommendations.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="recommendation"
                  badge={index === 2 ? "NEW" : undefined}
                  onRemove={removeRecommendation}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
