import { bestSellingProducts } from "./products";

export const categories = [
  "Women's Fashion",
  "Men's Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby's & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

export const colors = [
  { id: "color-1", label: "Color 1", hex: "#000000" },
  { id: "color-2", label: "Color 2", hex: "#FF0000" },
  { id: "color-3", label: "Color 3", hex: "#00FF66" },
];

// Sample data: 12 items so pagination works. Replace with your API / database.
export const productsList = Array.from({ length: 12 }, (_, index) => ({
  ...bestSellingProducts[index % bestSellingProducts.length],
  id: index + 1,
  color: colors[index % colors.length].id,
}));
