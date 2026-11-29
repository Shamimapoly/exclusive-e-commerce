import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";
import { initialCartItems } from "@/data/cart";

export const metadata = { title: "Checkout | Exclusive" };

export default function CheckoutPage() {
  return (
    <main className="mx-auto w-full max-w-[1170px] flex-1 px-4 pb-16 pt-10 md:pb-20 md:pt-12">
      <nav aria-label="Breadcrumb" className="mb-10 text-sm text-black/50">
        <Link href="/account" className="hover:text-black">
          Account
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <Link href="/account" className="hover:text-black">
          My Account
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <Link href="/product" className="hover:text-black">
          Product
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <Link href="/cart" className="hover:text-black">
          View Cart
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <span className="text-black">Checkout</span>
      </nav>

      <CheckoutForm items={initialCartItems} />
    </main>
  );
}
