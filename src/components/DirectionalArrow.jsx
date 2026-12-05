export default function DirectionalArrow({ direction = "right", className = "" }) {
  const path =
    direction === "left"
      ? "M8 1L1 8L8 15M1 8H17"
      : "M10 1L17 8L10 15M17 8H1";

  return (
    <svg
      width="18"
      height="16"
      viewBox="0 0 18 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
