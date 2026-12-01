"use client";

import { useContext, useMemo } from "react";
import Link from "next/link";
import { DataContext } from "@/context/DataContext";

export default function ApiCategoryNavigation({ mobile = false }) {
  const { data } = useContext(DataContext);
  const categories = useMemo(
    () => [...new Set(data.map((product) => product.category).filter(Boolean))],
    [data],
  );

  if (mobile) {
    return (
      <div className="mb-4 flex gap-3 overflow-x-auto pb-2 md:hidden">
        {categories.slice(0, 6).map((category) => (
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
        {categories.map((category) => (
          <li key={category}>
            <Link
              href="/product"
              className="flex items-center justify-between text-sm transition-colors hover:text-[#DB4444]"
            >
              {category}
              <span aria-hidden="true">›</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
