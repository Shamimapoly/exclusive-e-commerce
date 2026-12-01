"use client";

import { useContext, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { DataContext } from "@/context/DataContext";

export default function CartContent() {
  const {
    data,
    loading,
    error,
    cartItems,
    updateCartQuantity,
    removeFromCart,
  } = useContext(DataContext);
  const [coupon, setCoupon] = useState("");
  const [notice, setNotice] = useState("");

  const productsInCart = cartItems.map((item) => ({
    product: data.find((product) => product.id === item.productId),
    quantity: item.quantity,
  }));

  if (loading) {
    return <p role="status">Loading cart products...</p>;
  }

  if (error) {
    return (
      <p role="alert" className="text-red-600">
        {error}
      </p>
    );
  }

  if (productsInCart.some((item) => !item.product)) {
    return (
      <p role="alert" className="text-red-600">
        A cart product is unavailable.
      </p>
    );
  }

  const subtotal = productsInCart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  function updateQuantity(productId, quantity) {
    const parsedQuantity = Number(quantity);
    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 1) return;

    updateCartQuantity(productId, parsedQuantity);
    setNotice("");
  }

  function removeItem(productId) {
    removeFromCart(productId);
    setNotice("");
  }

  function applyCoupon() {
    setNotice(
      coupon.trim()
        ? "Coupon validation is not available yet."
        : "Enter a coupon code first.",
    );
  }

  if (productsInCart.length === 0) {
    return (
      <section className="rounded border border-black/10 px-6 py-16 text-center">
        <h1 className="text-2xl font-medium">Your cart is empty</h1>
        <p className="mt-3 text-sm text-black/60">
          Browse products and add something you like.
        </p>
        <Link
          href="/product"
          className="mt-7 inline-flex h-12 items-center rounded bg-[#DB4444] px-8 text-sm font-medium text-white hover:bg-[#c23a3a]"
        >
          Return To Shop
        </Link>
      </section>
    );
  }

  return (
    <>
      <div className="mb-6 hidden grid-cols-[minmax(0,2fr)_0.8fr_0.8fr_0.8fr] rounded px-6 py-5 text-sm shadow-[0_1px_13px_rgba(0,0,0,0.05)] md:grid">
        <span>Product</span>
        <span>Price</span>
        <span>Quantity</span>
        <span className="text-right">Subtotal</span>
      </div>

      <ul className="space-y-5">
        {productsInCart.map(({ product, quantity }) => (
          <li
            key={product.id}
            className="grid grid-cols-2 items-center gap-x-4 gap-y-3 rounded px-5 py-4 shadow-[0_1px_13px_rgba(0,0,0,0.05)] md:grid-cols-[minmax(0,2fr)_0.8fr_0.8fr_0.8fr] md:px-6"
          >
            <div className="col-span-2 flex min-w-0 items-center gap-3 md:col-span-1">
              <div className="relative h-12 w-12 shrink-0">
                <Image
                  src={product.image}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-contain"
                />
                <button
                  type="button"
                  aria-label={`Remove ${product.name} from cart`}
                  onClick={() => removeItem(product.id)}
                  className="absolute -left-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#DB4444] text-xs leading-none text-white"
                >
                  ×
                </button>
              </div>
              <span className="truncate text-sm">{product.name}</span>
            </div>

            <div className="text-sm md:text-base">
              <span className="mr-2 text-xs text-black/50 md:hidden">Price:</span>
              ${product.price.toFixed(2)}
            </div>

            <label className="flex items-center gap-2 text-xs text-black/50 md:block">
              <span className="md:sr-only">Quantity for {product.name}</span>
              <input
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                aria-label={`Quantity for ${product.name}`}
                value={quantity}
                onChange={(event) =>
                  updateQuantity(product.id, event.target.value)
                }
                className="h-10 w-[72px] rounded border border-black/30 px-3 text-sm text-black outline-none focus:border-[#DB4444]"
              />
            </label>

            <div className="col-span-2 text-right text-sm md:col-span-1 md:text-base">
              <span className="mr-2 text-xs text-black/50 md:hidden">
                Subtotal:
              </span>
              ${(product.price * quantity).toFixed(2)}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row">
        <Link
          href="/product"
          className="inline-flex h-12 items-center justify-center rounded border border-black/40 px-8 text-sm transition-colors hover:border-black"
        >
          Return To Shop
        </Link>
        <button
          type="button"
          onClick={() => setNotice("Cart quantities have been recalculated.")}
          className="h-12 rounded border border-black/40 px-8 text-sm transition-colors hover:border-black"
        >
          Update Cart
        </button>
      </div>

      <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
        <section>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="cart-coupon-code">
              Coupon code
            </label>
            <input
              id="cart-coupon-code"
              value={coupon}
              onChange={(event) => {
                setCoupon(event.target.value);
                setNotice("");
              }}
              placeholder="Coupon Code"
              className="h-12 min-w-0 flex-1 rounded border border-black/40 px-4 text-sm outline-none focus:border-[#DB4444]"
            />
            <button
              type="button"
              onClick={applyCoupon}
              className="h-12 rounded bg-[#DB4444] px-7 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a]"
            >
              Apply Coupon
            </button>
          </div>
          {notice && (
            <p role="status" aria-live="polite" className="mt-3 text-sm text-[#DB4444]">
              {notice}
            </p>
          )}
        </section>

        <section className="rounded border border-black px-5 py-5 sm:px-6">
          <h2 className="text-lg font-medium">Cart Total</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between border-b border-black/20 pb-3">
              <dt>Subtotal:</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-b border-black/20 pb-3">
              <dt>Shipping:</dt>
              <dd>Free</dd>
            </div>
            <div className="flex justify-between">
              <dt>Total:</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
          </dl>
          <div className="mt-5 text-center">
            <Link
              href="/checkout"
              className="inline-flex h-12 items-center justify-center rounded bg-[#DB4444] px-8 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a]"
            >
              Proceed to checkout
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
