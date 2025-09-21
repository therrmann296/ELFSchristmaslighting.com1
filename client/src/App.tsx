import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { queryClient } from "./lib/queryClient";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ElfSection from "@/components/ElfSection";
import KpiSection from "@/components/KpiSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import QuoteSection from "@/components/QuoteSection";
import Footer from "@/components/Footer";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header />
          <main>
            <Hero />
            <ElfSection />
            <KpiSection />
            <ProcessSection />
            <ServicesSection />
            <GallerySection />
            <ReviewsSection />
            <QuoteSection />
          </main>
          <Footer />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;