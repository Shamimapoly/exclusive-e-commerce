"use client";

import { useContext } from "react";
import Image from "next/image";
import { DataContext } from "@/context/DataContext";

export default function ApiHeroVisual() {
  const { data } = useContext(DataContext);
  const phone = data.find((product) => product.category === "smartphones");

  if (!phone) {
    return null;
  }

  return (
    <div className="absolute bottom-8 right-7 top-8 hidden w-[38%] items-center justify-center sm:flex">
      <div className="absolute h-48 w-48 rounded-full bg-fuchsia-500/25 blur-3xl" />
      <Image
        src={phone.image}
        alt={phone.name}
        fill
        sizes="(min-width: 768px) 360px, 38vw"
        className="relative object-contain p-2"
      />
    </div>
  );
}
