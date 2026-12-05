"use client";

import { useContext, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "./ProductCard";
import StarRating from "./StarRating";
import { DataContext } from "@/context/DataContext";

function DeliveryRow({ title, description, children }) {
  return (
    <div className="flex items-center gap-4 px-4 py-4 sm:px-5">
      <span className="shrink-0">{children}</span>
      <div>
        <h3 className="text-sm font-medium">{title}</h3>
        <p className="mt-1 text-xs text-black/60">{description}</p>
      </div>
    </div>
  );
}

const productColors = [
  { label: "Blue", value: "#A5B9D2" },
  { label: "Red", value: "#DB4444" },
];
const productSizes = ["XS", "S", "M", "L", "XL"];

export default function ProductDetails({ productId }) {
  const {
    data,
    loading,
    error,
    addToCart,
    wishlistItems,
    toggleWishlist,
  } = useContext(DataContext);
  const product = data.find((item) => String(item.id) === String(productId));
  const isWishlisted = product
    ? wishlistItems.includes(product.id)
    : false;
  const relatedProducts = data
    .filter((item) => String(item.id) !== String(productId))
    .slice(0, 4);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(productColors[0].value);
  const [selectedSize, setSelectedSize] = useState("M");
  const [notice, setNotice] = useState("");
  const galleryImages = product
    ? Array.from(
        { length: 3 },
        (_, index) => product.images?.[index] || product.image,
      )
    : [];
  const activeImage =
    galleryImages[Math.min(selectedImage, galleryImages.length - 1)];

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
    addToCart(product.id, quantity);
    setNotice("Added to cart.");
  }

  return (
    <main className="mx-auto w-full max-w-[1170px] flex-1 px-4 pb-16 pt-10 md:pb-20 md:pt-12">
      <nav aria-label="Breadcrumb" className="mb-8 text-xs text-black/50 sm:mb-10 sm:text-sm">
        <Link href="/" className="hover:text-black">
          Account
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <Link href="/product" className="capitalize hover:text-black">
          {product.category || "Products"}
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <span className="text-black">{product.name}</span>
      </nav>

      <section className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.85fr)] lg:gap-10">
        <div className="grid gap-4 lg:grid-cols-[90px_minmax(0,1fr)]">
          <div className="order-2 flex gap-3 overflow-x-auto lg:order-1 lg:h-full lg:flex-col lg:overflow-visible">
            {galleryImages.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setSelectedImage(index)}
                aria-label={`View product image ${index + 1}`}
                aria-pressed={selectedImage === index}
                className={`relative aspect-square w-[76px] shrink-0 overflow-hidden rounded bg-[#F5F5F5] sm:w-[88px] lg:aspect-auto lg:min-h-0 lg:w-full lg:flex-1 ${
                  selectedImage === index ? "ring-1 ring-black/30" : ""
                }`}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 90px, 88px"
                  className="object-contain p-2"
                />
              </button>
            ))}
          </div>

          <div className="relative order-1 aspect-[1/1] overflow-hidden rounded bg-[#F5F5F5] lg:order-2">
            <Image
              src={activeImage || product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-contain p-6 sm:p-10"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-col">
          <h1 className="text-xl font-semibold leading-7 tracking-wide sm:text-2xl">
            {product.name}
          </h1>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StarRating value={product.rating} size={16} />
            <span className="text-xs text-black/50 sm:text-sm">
              ({product.reviews} Reviews)
            </span>
            <span className="text-black/30" aria-hidden="true">
              |
            </span>
            <span className="text-xs text-[#00A650] sm:text-sm">In Stock</span>
          </div>

          <p className="mt-3 border-b border-black/20 pb-4 text-xl sm:text-2xl">
            ${product.price.toFixed(2)}
          </p>
          <p className="mt-4 border-b border-black/20 pb-4 text-xs leading-5 sm:text-sm sm:leading-6">
            {product.description ||
              `A quality product from our ${product.category} collection.`}
          </p>

          <div className="mt-4 flex items-center gap-3 text-sm">
            <span className="font-medium">Colours:</span>
            <div className="flex items-center gap-2" role="group" aria-label="Choose a colour">
              {productColors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  aria-label={color.label}
                  aria-pressed={selectedColor === color.value}
                  onClick={() => setSelectedColor(color.value)}
                  className={`h-[18px] w-[18px] rounded-full border border-black/20 ${
                    selectedColor === color.value
                      ? "ring-1 ring-black ring-offset-2"
                      : ""
                  }`}
                  style={{ backgroundColor: color.value }}
                />
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium">Size:</span>
            <div className="flex items-center gap-2" role="group" aria-label="Choose a size">
              {productSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={selectedSize === size}
                  onClick={() => setSelectedSize(size)}
                  className={`flex h-7 min-w-7 items-center justify-center rounded border px-1.5 text-xs transition-colors ${
                    selectedSize === size
                      ? "border-[#DB4444] bg-[#DB4444] text-white"
                      : "border-black/30 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="flex h-10 items-center overflow-hidden rounded border border-black/30">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="h-full w-8 text-xl transition-colors hover:bg-[#DB4444] hover:text-white sm:w-9"
              >
                −
              </button>
              <span
                aria-live="polite"
                className="flex h-full w-10 items-center justify-center border-x border-black/20 text-sm font-medium"
              >
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((value) => value + 1)}
                className="h-full w-8 bg-[#DB4444] text-xl text-white transition-colors hover:bg-[#c23a3a] sm:w-9"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handlePurchaseIntent}
              className="h-10 min-w-32 flex-1 rounded bg-[#DB4444] px-5 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a] sm:flex-none"
            >
              Buy Now
            </button>
            <button
              type="button"
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
              aria-pressed={isWishlisted}
              onClick={() => toggleWishlist(product.id)}
              className={`flex h-10 w-10 items-center justify-center rounded border border-black/30 transition-colors hover:border-[#DB4444] hover:text-[#DB4444] ${
                isWishlisted ? "text-[#DB4444]" : ""
              }`}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill={isWishlisted ? "#DB4444" : "none"}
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

          <div className="mt-5 divide-y divide-black/20 rounded border border-black/30">
            <DeliveryRow
              title="Free Delivery"
              description="Enter your postal code to check delivery availability."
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
              title="Return Delivery"
              description="Free 30 Days Delivery Returns. Details"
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

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-[30px]">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
