import { Suspense } from "react";
import "@/app/globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NotFoundContent from "@/components/NotFoundContent";
import TopHeader from "@/components/TopHeader";
import { DataProvider } from "@/context/DataContext";

export default function NotFound() {
  return (
    <DataProvider>
      <div className="flex min-h-screen flex-col">
        <TopHeader />
        <Suspense fallback={<div className="h-[60px] md:h-[82px]" aria-hidden="true" />}>
          <Header />
        </Suspense>
        <NotFoundContent />
        <Footer />
      </div>
    </DataProvider>
  );
}
