import Link from "next/link";
import CartContent from "@/components/CartContent";

export const metadata = { title: "Cart | Exclusive" };

export default function CartPage() {
  return (
    <main className="mx-auto w-full max-w-[1170px] flex-1 px-4 pb-16 pt-10 md:pb-20 md:pt-12">
      <nav aria-label="Breadcrumb" className="mb-10 text-sm text-black/50">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <span className="text-black">Cart</span>
      </nav>

      <CartContent />
    </main>
  );
}
