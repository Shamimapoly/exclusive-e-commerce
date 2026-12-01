"use client";

import { useContext, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "./ProductCard";
import StarRating from "./StarRating";
import { DataContext } from "@/context/DataContext";

function DeliveryRow({ title, description, children }) {
  return (
    <div className="flex items-center gap-4 px-4 py-4">
      <span className="shrink-0">{children}</span>
      <div>
        <h3 className="text-sm font-medium">{title}</h3>
        <p className="mt-1 text-xs text-black/60">{description}</p>
      </div>
    </div>
  );
}

export default function ProductDetails({ productId }) {
  const { data, loading, error, addToCart } = useContext(DataContext);
  const product = data.find((item) => String(item.id) === String(productId));
  const relatedProducts = data
    .filter((item) => String(item.id) !== String(productId))
    .slice(0, 4);
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState("");

  if (loading) {
    return (
      <main className="mx-auto w-full max-w-[1170px] flex-1 px-4 py-16">
        <p role="status">Loading product...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto w-full max-w-[1170px] flex-1 px-4 py-16">
        <p role="alert" className="text-red-600">
          {error}
        </p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="mx-auto w-full max-w-[1170px] flex-1 px-4 py-16">
        <p>Product not found.</p>
      </main>
    );
  }

  function handlePurchaseIntent() {
    addToCart(product.id);
    setNotice("Added to cart.");
  }

  return (
    <main className="mx-auto w-full max-w-[1170px] flex-1 px-4 pb-16 pt-10 md:pb-20 md:pt-12">
      <nav aria-label="Breadcrumb" className="mb-10 text-sm text-black/50">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <Link href="/product" className="hover:text-black">
          Products
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <span className="text-black">{product.name}</span>
      </nav>

      <section className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-[70px]">
        <div className="relative aspect-[1.12/1] overflow-hidden rounded bg-[#F5F5F5]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain p-8 sm:p-12"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="text-2xl font-semibold tracking-wide">
            {product.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <StarRating value={product.rating} size={18} />
            <span className="text-sm text-black/50">
              ({product.reviews} Reviews)
            </span>
            <span className="text-black/30" aria-hidden="true">
              |
            </span>
            <span className="text-sm text-[#00A650]">In Stock</span>
          </div>

          <p className="mt-4 text-2xl">${product.price.toFixed(2)}</p>
          <p className="mt-5 border-b border-black/20 pb-6 text-sm leading-6">
            {product.description ||
              `A quality product from our ${product.category} collection.`}
          </p>

          <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-sm">
            <dt className="font-medium">Category</dt>
            <dd className="text-black/70">{product.category}</dd>
            <dt className="font-medium">Availability</dt>
            <dd className="text-black/70">In stock</dd>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex h-11 items-center overflow-hidden rounded border border-black/20">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="h-full w-10 text-xl transition-colors hover:bg-[#DB4444] hover:text-white"
              >
                −
              </button>
              <span
                aria-live="polite"
                className="flex h-full w-12 items-center justify-center border-x border-black/20"
              >
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((value) => value + 1)}
                className="h-full w-10 text-xl transition-colors hover:bg-[#DB4444] hover:text-white"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handlePurchaseIntent}
              className="h-11 flex-1 rounded bg-[#DB4444] px-6 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a] sm:flex-none"
            >
              Buy Now
            </button>
            <button
              type="button"
              aria-label="Add to wishlist"
              className="flex h-11 w-11 items-center justify-center rounded border border-black/20 transition-colors hover:border-[#DB4444] hover:text-[#DB4444]"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 20s-7-4.4-9-9.2C1.8 7.6 3.7 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.3 0 5.2 3.1 4 6.3-2 4.8-9 9.2-9 9.2z" />
              </svg>
            </button>
          </div>

          {notice && (
            <p role="status" aria-live="polite" className="mt-3 text-sm text-[#DB4444]">
              {notice}
            </p>
          )}

          <div className="mt-6 divide-y divide-black/20 rounded border border-black/30">
            <DeliveryRow
              title="Free Delivery"
              description="Delivery options are available at checkout."
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" />
                <circle cx="7.5" cy="19" r="1.5" />
                <circle cx="18" cy="19" r="1.5" />
              </svg>
            </DeliveryRow>
            <DeliveryRow
              title="Return Policy"
              description="Contact support for return and exchange information."
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 10a8 8 0 0114-4l2 2M20 4v4h-4M20 14a8 8 0 01-14 4l-2-2M4 20v-4h4" />
              </svg>
            </DeliveryRow>
          </div>
        </div>
      </section>

      <section className="mt-16 md:mt-20">
        <div className="mb-8 flex items-center gap-4">
          <span
            className="h-10 w-5 rounded bg-[#DB4444]"
            aria-hidden="true"
          />
          <h2 className="text-lg font-semibold text-[#DB4444]">Related Item</h2>
        </div>

        <div className="grid grid-cols-1 gap-x-[30px] gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
