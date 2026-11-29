const STAR =
  "M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.6 6 20.9l1.3-6.7-5-4.7 6.8-.8L12 2.5z";

/** Shows `value` out of 5 stars, supports halves (e.g. 4.5). */
export default function StarRating({ value = 0, size = 20 }) {
  return (
    <div className="flex" role="img" aria-label={`Rated ${value} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, value - i)) * 100;
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <clipPath id={`star-clip-${i}-${fill}`}>
                <rect x="0" y="0" width={(24 * fill) / 100} height="24" />
              </clipPath>
            </defs>
            <path d={STAR} fill="#BFBFBF" />
            <path d={STAR} fill="#FFAD33" clipPath={`url(#star-clip-${i}-${fill})`} />
          </svg>
        );
      })}
    </div>
  );
}
