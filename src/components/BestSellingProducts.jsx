import SectionHeading from "./SectionHeading";
import ApiProductGrid from "./ApiProductGrid";

export default function BestSellingProducts() {
  return (
    <section className="mx-auto w-full max-w-[1170px] px-4 py-12 md:py-20">
      <SectionHeading
        label="This Month"
        title="Best Selling Products"
        action={{ label: "View All", href: "/shop" }}
      />

      <div className="mt-10 lg:mt-[60px]">
        <ApiProductGrid limit={4} />
      </div>
    </section>
  );
}
