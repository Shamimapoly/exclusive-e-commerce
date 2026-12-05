import Link from "next/link";
import { categories } from "@/data/productsList";

export default function ApiCategoryNavigation({ mobile = false }) {
  if (mobile) {
    return (
      <div className="mb-4 flex gap-3 overflow-x-auto pb-2 md:hidden">
        {categories.map((category) => (
          <Link
            key={category}
            href="/product"
            className="shrink-0 rounded-full bg-[#F5F5F5] px-4 py-2 text-xs"
          >
            {category}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <aside className="hidden border-r border-black/20 pr-4 md:block">
      <ul className="space-y-3 pt-1">
        {categories.map((category, index) => (
          <li key={category}>
            <Link
              href="/product"
              className="flex items-center justify-between text-sm transition-colors hover:text-[#DB4444]"
            >
              {category}
              {index < 2 && (
                <svg
                  width="8"
                  height="13"
                  viewBox="0 0 8 13"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4.95 6.364L0 1.414L1.414 0L7.778 6.364L1.414 12.728L0 11.314L4.95 6.364Z"
                    fill="black"
                  />
                </svg>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
