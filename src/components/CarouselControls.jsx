"use client";

import DirectionalArrow from "./DirectionalArrow";

export default function CarouselControls({
  targetId,
  onPrevious,
  onNext,
  arrowVariant = "chevron",
}) {
  function scroll(direction) {
    const carousel = document.getElementById(targetId);
    if (carousel) {
      carousel.scrollBy({
        left: direction * carousel.clientWidth,
        behavior: "smooth",
      });
    }
  }

  return (
    <div className="flex items-center gap-2">
      {[-1, 1].map((direction) => (
        <button
          key={direction}
          type="button"
          aria-label={direction < 0 ? "Show previous items" : "Show next items"}
          onClick={
            direction < 0
              ? onPrevious || (() => scroll(direction))
              : onNext || (() => scroll(direction))
          }
          className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#F5F5F5] text-black transition-colors hover:bg-[#DB4444] hover:text-white"
        >
          {arrowVariant === "line" ? (
            <DirectionalArrow direction={direction < 0 ? "left" : "right"} />
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {direction < 0 ? (
                <path d="m15 18-6-6 6-6" />
              ) : (
                <path d="m9 18 6-6-6-6" />
              )}
            </svg>
          )}
        </button>
      ))}
    </div>
  );
}
