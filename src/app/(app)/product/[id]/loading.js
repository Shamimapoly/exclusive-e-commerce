export default function ProductLoading() {
  return (
    <main
      aria-label="Loading product"
      className="mx-auto min-h-[520px] w-full max-w-[1170px] flex-1 px-4 py-12"
    >
      <div className="grid animate-pulse gap-10 md:grid-cols-2 md:gap-12">
        <div className="aspect-[1.12/1] rounded bg-[#F5F5F5]" />
        <div className="space-y-5">
          <div className="h-8 w-2/3 rounded bg-[#F5F5F5]" />
          <div className="h-5 w-1/3 rounded bg-[#F5F5F5]" />
          <div className="h-24 rounded bg-[#F5F5F5]" />
          <div className="h-12 w-2/3 rounded bg-[#F5F5F5]" />
        </div>
      </div>
    </main>
  );
}
