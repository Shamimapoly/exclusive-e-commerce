import ProductDetails from "@/components/ProductDetails";
import { productsList } from "@/data/productsList";

export function generateStaticParams() {
  return productsList.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: `Product ${id} | Exclusive`,
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  return <ProductDetails productId={id} />;
}
