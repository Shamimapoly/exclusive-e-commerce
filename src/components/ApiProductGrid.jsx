"use client";

import { useContext, useState } from "react";
import { DataContext } from "@/context/DataContext";
import CarouselControls from "./CarouselControls";
import ProductCard from "./ProductCard";

export default function ApiProductGrid({
  limit,
  id,
  carousel = false,
  pages = false,
  arrowVariant = "chevron",
}) {
  const { data, loading, error } = useContext(DataContext);
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = limit || data.length || 1;
  const pageCount = Math.ceil(data.length / pageSize);
  const currentPage = pageCount > 0 ? pageIndex % pageCount : 0;

  if (loading) {
    return (
      <p className="rounded bg-[#F5F5F5] p-6 text-sm text-black/60" role="status">
        Loading products...
      </p>
    );
  }

  if (error) {
    return (
      <p className="rounded bg-[#F5F5F5] p-6 text-sm text-red-600" role="alert">
        {error}
      </p>
    );
  }

  const products = pages
    ? data.slice(currentPage * pageSize, (currentPage + 1) * pageSize)
    : limit
      ? data.slice(0, limit)
      : data;

  if (products.length === 0) {
    return (
      <p className="rounded bg-[#F5F5F5] p-6 text-sm text-black/60">
        No products available.
      </p>
    );
  }

  return (
    <>
      {pages && pageCount > 1 && (
        <div className="mb-4 flex justify-end">
          <CarouselControls
            onPrevious={() =>
              setPageIndex((current) =>
                current === 0 ? pageCount - 1 : current - 1,
              )
            }
            onNext={() => setPageIndex((current) => (current + 1) % pageCount)}
            arrowVariant={arrowVariant}
          />
        </div>
      )}
      <div
        id={id}
        className={
          carousel
            ? "grid auto-cols-[minmax(240px,calc((100%-90px)/4))] grid-flow-col gap-x-[30px] overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            : "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[30px]"
        }
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
