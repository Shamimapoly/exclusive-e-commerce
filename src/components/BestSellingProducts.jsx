import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import { bestSellingProducts } from "@/data/products";

export default function BestSellingProducts({ products = bestSellingProducts }) {
  return (
    <section className="mx-auto w-full max-w-[1170px] px-4 py-12 md:py-20">
      <SectionHeading
        label="This Month"
        title="Best Selling Products"
        action={{ label: "View All", href: "/shop" }}
      />

      <div className="mt-10 grid grid-cols-1 gap-x-[30px] gap-y-10 sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
