"use client";

import { useContext } from "react";
import Image from "next/image";
import Link from "next/link";
import { DataContext } from "@/context/DataContext";

function FeaturedTile({ product, className = "" }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className={`group relative flex min-h-[220px] overflow-hidden rounded bg-black p-6 text-white ${className}`}
    >
      <Image
        src={product.image}
        alt={product.name}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-contain p-8 opacity-75 transition-transform duration-300 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
      <span className="relative z-10 mt-auto max-w-[220px]">
        <span className="block text-lg font-semibold">{product.name}</span>
        <span className="mt-1 line-clamp-2 block text-xs text-white/75">
          {product.description}
        </span>
        <span className="mt-3 inline-block border-b border-white/70 pb-1 text-xs">
          Shop Now
        </span>
      </span>
    </Link>
  );
}

export default function ApiFeaturedTiles() {
  const { data, loading, error } = useContext(DataContext);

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

  const products = data.slice(0, 4);
  if (products.length < 4) {
    return (
      <p className="rounded bg-[#F5F5F5] p-6 text-sm text-black/60">
        Not enough products to display featured items.
      </p>
    );
  }

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      <FeaturedTile product={products[0]} className="min-h-[420px]" />
      <div className="grid gap-4 sm:grid-cols-2">
        <FeaturedTile product={products[1]} className="sm:col-span-2" />
        <FeaturedTile product={products[2]} className="min-h-[190px]" />
        <FeaturedTile product={products[3]} className="min-h-[190px]" />
      </div>
    </div>
  );
}
