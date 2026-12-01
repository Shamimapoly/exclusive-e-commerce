"use client";

import { useContext, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { DataContext } from "@/context/DataContext";

const initialBilling = {
  firstName: "",
  companyName: "",
  streetAddress: "",
  apartment: "",
  townCity: "",
  phone: "",
  email: "",
};

const billingFields = [
  { name: "firstName", label: "First Name", required: true, autoComplete: "given-name" },
  { name: "companyName", label: "Company Name", required: false, autoComplete: "organization" },
  { name: "streetAddress", label: "Street Address", required: true, autoComplete: "street-address" },
  { name: "apartment", label: "Apartment, floor, etc. (optional)", required: false, autoComplete: "address-line2" },
  { name: "townCity", label: "Town/City", required: true, autoComplete: "address-level2" },
  { name: "phone", label: "Phone Number", required: true, autoComplete: "tel", type: "tel" },
  { name: "email", label: "Email Address", required: true, autoComplete: "email", type: "email" },
];

const inputClass =
  "h-[42px] w-full rounded bg-[#F5F5F5] px-4 text-sm outline-none transition-shadow focus:ring-2 focus:ring-[#DB4444]/40";

function PaymentBadge({ children, className = "" }) {
  return (
    <span
      className={`inline-flex h-6 items-center rounded px-2 text-[10px] font-bold ${className}`}
    >
      {children}
    </span>
  );
}

export default function CheckoutForm() {
  const { data, loading, error, cartItems } = useContext(DataContext);
  const [billing, setBilling] = useState(initialBilling);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [coupon, setCoupon] = useState("");
  const [notice, setNotice] = useState("");
  const orderItems = cartItems.map((item) => ({
    product: data.find((product) => product.id === item.productId),
    quantity: item.quantity,
  }));

  if (loading) {
    return <p role="status">Loading checkout products...</p>;
  }

  if (error) {
    return (
      <p role="alert" className="text-red-600">
        {error}
      </p>
    );
  }

  if (orderItems.some((item) => !item.product)) {
    return (
      <p role="alert" className="text-red-600">
        A checkout product is unavailable.
      </p>
    );
  }

  if (orderItems.length === 0) {
    return (
      <section className="text-center">
        <h1 className="text-2xl font-medium">Your cart is empty</h1>
        <Link
          href="/product"
          className="mt-7 inline-flex h-12 items-center rounded bg-[#DB4444] px-8 text-sm font-medium text-white hover:bg-[#c23a3a]"
        >
          Return To Shop
        </Link>
      </section>
    );
  }

  const subtotal = orderItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );
  const shipping = 0;
  const total = subtotal + shipping;

  function updateBilling(event) {
    setBilling((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
    setNotice("");
  }

  function handleCoupon() {
    setNotice(
      coupon.trim()
        ? "Coupon validation is not available yet."
        : "Enter a coupon code first.",
    );
  }

  function handlePlaceOrder(event) {
    event.preventDefault();
    setNotice("Order placement is not connected to a checkout service yet.");
  }

  return (
    <form
      onSubmit={handlePlaceOrder}
      className="grid gap-12 md:grid-cols-[1fr_.95fr] md:gap-16"
    >
      <section>
        <h1 className="mb-6 text-3xl font-medium tracking-wide">
          Billing Details
        </h1>

        <div className="space-y-4">
          {billingFields.map((field) => (
            <label key={field.name} className="block text-sm">
              <span className="mb-2 block text-black/50">
                {field.label}
                {field.required && (
                  <span className="text-[#DB4444]" aria-hidden="true">
                    *
                  </span>
                )}
              </span>
              <input
                type={field.type || "text"}
                name={field.name}
                autoComplete={field.autoComplete}
                required={field.required}
                value={billing[field.name]}
                onChange={updateBilling}
                className={inputClass}
              />
            </label>
          ))}
        </div>

        <label className="mt-5 flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            defaultChecked
            className="h-4 w-4 accent-[#DB4444]"
          />
          Save this information for faster check-out next time
        </label>
      </section>

      <section aria-labelledby="order-heading" className="pt-2 md:pt-16">
        <h2 id="order-heading" className="sr-only">
          Your order
        </h2>
        <ul className="space-y-4">
          {orderItems.map(({ product, quantity }) => (
            <li
              key={product.id}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative h-12 w-12 shrink-0">
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <span className="truncate text-sm">{product.name}</span>
                {quantity > 1 && (
                  <span className="text-sm text-black/50">× {quantity}</span>
                )}
              </div>
              <span className="shrink-0 text-sm">
                ${(product.price * quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between border-b border-black/20 pb-3">
            <dt>Subtotal:</dt>
            <dd>${subtotal.toFixed(2)}</dd>
          </div>
          <div className="flex justify-between border-b border-black/20 pb-3">
            <dt>Shipping:</dt>
            <dd>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Total:</dt>
            <dd>${total.toFixed(2)}</dd>
          </div>
        </dl>

        <fieldset className="mt-5 space-y-4">
          <legend className="sr-only">Payment method</legend>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="radio"
              name="paymentMethod"
              value="bank"
              checked={paymentMethod === "bank"}
              onChange={() => setPaymentMethod("bank")}
              className="h-4 w-4 accent-black"
            />
            <span>Bank</span>
            <span className="ml-auto flex items-center gap-1">
              <PaymentBadge className="bg-white text-[#1A1F71]">VISA</PaymentBadge>
              <PaymentBadge className="bg-[#EB001B] text-white">MC</PaymentBadge>
              <PaymentBadge className="bg-[#F5F5F5] text-[#DB4444]">bKash</PaymentBadge>
            </span>
          </label>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="radio"
              name="paymentMethod"
              value="cash"
              checked={paymentMethod === "cash"}
              onChange={() => setPaymentMethod("cash")}
              className="h-4 w-4 accent-black"
            />
            Cash on delivery
          </label>
        </fieldset>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="coupon-code">
            Coupon code
          </label>
          <input
            id="coupon-code"
            value={coupon}
            onChange={(event) => {
              setCoupon(event.target.value);
              setNotice("");
            }}
            placeholder="Coupon Code"
            className="h-12 min-w-0 flex-1 rounded border border-black px-4 text-sm outline-none focus:border-[#DB4444]"
          />
          <button
            type="button"
            onClick={handleCoupon}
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

        <button
          type="submit"
          className="mt-5 h-12 w-full rounded bg-[#DB4444] px-7 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a] sm:w-auto"
        >
          Place Order
        </button>
      </section>
    </form>
  );
}
