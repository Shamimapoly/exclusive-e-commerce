import { notFound } from "next/navigation";
import ProductDetails from "@/components/ProductDetails";
import { productsList } from "@/data/productsList";

export function generateStaticParams() {
  return productsList.map((product) => ({ id: String(product.id) }));
}

async function getProduct(params) {
  const { id } = await params;
  return productsList.find((product) => String(product.id) === id);
}

export async function generateMetadata({ params }) {
  const product = await getProduct(params);

  return {
    title: product ? `${product.name} | Exclusive` : "Product not found | Exclusive",
  };
}

export default async function ProductPage({ params }) {
  const product = await getProduct(params);

  if (!product) {
    notFound();
  }

  const relatedProducts = productsList
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  return (
    <ProductDetails product={product} relatedProducts={relatedProducts} />
  );
}
