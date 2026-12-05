"use client";

import { useContext, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import StarRating from "./StarRating";
import { DataContext } from "@/context/DataContext";

function RoundButton({ label, onClick, pressed, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white transition-colors hover:bg-black/5"
    >
      {children}
    </button>
  );
}

function TrashIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 5.57143H5.33333L6.66667 21H17.3333L18.6667 5.57143H4M12 9.42857V17.1429M15.3333 9.42857L14.6667 17.1429M8.66667 9.42857L9.33333 17.1429M9.33333 5.57143L10 3H14L14.6667 5.57143"
        stroke="black"
        strokeWidth="1.56"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProductCard({
  product,
  onQuickView,
  onRemove,
  variant = "catalog",
  badge,
}) {
  const { id, name, image, price, oldPrice, rating, reviews } = product;
  const href = product.href || `/product/${id}`;
  const { addToCart, wishlistItems, toggleWishlist, removeFromWishlist } =
    useContext(DataContext);
  const [addedToCart, setAddedToCart] = useState(false);
  const liked = wishlistItems.includes(id);
  const isWishlist = variant === "wishlist";
  const isRecommendation = variant === "recommendation";
  const discount =
    oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

  return (
    <article className="w-full">
      {/* Image box */}
      <div className="group relative aspect-[270/250] w-full overflow-hidden rounded-[4px] bg-[#F5F5F5]">
        <Link href={href} className="absolute inset-0" aria-label={name}>
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
            className="object-contain"
          />
        </Link>

        {!badge && discount > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded bg-[#DB4444] px-2 py-1 text-[10px] text-white">
            -{discount}%
          </span>
        )}
        {badge && (
          <span className="absolute left-3 top-3 z-10 rounded bg-[#00FF66] px-2 py-1 text-[10px] text-black">
            {badge}
          </span>
        )}

        <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
          {isWishlist ? (
            <RoundButton
              label={`Remove ${name} from wishlist`}
              onClick={() => removeFromWishlist(id)}
            >
              <TrashIcon />
            </RoundButton>
          ) : isRecommendation ? (
            <RoundButton
              label={`Delete ${name} from recommendations`}
              onClick={() => onRemove?.(id)}
            >
              <TrashIcon />
            </RoundButton>
          ) : (
            <>
              <RoundButton
                label={liked ? "Remove from wishlist" : "Add to wishlist"}
                pressed={liked}
                onClick={() => toggleWishlist(id)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill={liked ? "#DB4444" : "none"} stroke={liked ? "#DB4444" : "currentColor"} strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20s-7-4.4-9-9.2C1.8 7.6 3.7 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.3 0 5.2 3.1 4 6.3-2 4.8-9 9.2-9 9.2z" />
                </svg>
              </RoundButton>
              <RoundButton label="Quick view" onClick={() => onQuickView?.(product)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
              </RoundButton>
            </>
          )}
        </div>

        {variant === "catalog" && (
          <button
            type="button"
            onClick={() => {
              addToCart(id);
              setAddedToCart(true);
            }}
            className="absolute bottom-0 left-0 z-10 w-full bg-black py-2.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
          >
            {addedToCart ? "Added To Cart" : "Add To Cart"}
          </button>
        )}
      </div>

      {variant !== "catalog" && (
        <button
          type="button"
          onClick={() => {
            addToCart(id);
            setAddedToCart(true);
          }}
          className="flex h-9 w-full items-center justify-center gap-2 bg-black text-xs font-medium text-white transition-colors hover:bg-black/80"
        >
          <svg width="18" height="18" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 5h4l3 17h16" />
            <path d="M10 16.7h15.6l1.8-9H8" />
            <circle cx="11" cy="26" r="1" />
            <circle cx="25" cy="26" r="1" />
          </svg>
          {addedToCart ? "Added To Cart" : "Add To Cart"}
        </button>
      )}

      {/* Info */}
      <div className="mt-4 space-y-2">
        <h3 className="text-sm font-medium leading-5">
          <Link href={href} className="hover:underline">{name}</Link>
        </h3>

        <p className="flex items-center gap-3 text-sm font-medium leading-5">
          <span className="text-[#DB4444]">${price}</span>
          {oldPrice && (
            <span className="text-black/50 line-through">
              ${oldPrice}
            </span>
          )}
        </p>

        {(!isWishlist || isRecommendation) && (
          <div className="flex items-center gap-2">
            <StarRating value={rating} />
            <span className="text-xs font-semibold leading-[18px] text-black/50">
              ({reviews})
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
