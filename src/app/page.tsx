import type { Metadata } from "next";
import Grid from "@/components/Grid/Grid";
import FilterPanel from "@/components/Filters/FilterPanel";
import SubmitButton from "@/components/UI/Button";

export const metadata: Metadata = {
  title: "RFM Segmentasyon",
  description: "RFM analizi.",
};

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <header className="md:flex md:justify-between md:items-center mb-4">
        <h1 className="text-2xl font-bold">RFM Segmentasyon</h1>
        <FilterPanel />
      </header>
      <section>
        <Grid />
        <SubmitButton />
      </section>
      <footer className="text-center mt-8 text-gray-500">
        <p>RFM</p>
      </footer>
    </main>
  );
}
