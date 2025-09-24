import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { queryClient } from "./lib/queryClient";
import { Switch, Route } from "wouter";

import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MobileHeroSupport from "@/components/MobileHeroSupport";
import ElfSection from "@/components/ElfSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import QuoteSection from "@/components/QuoteSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";

// Main homepage component
function HomePage() {

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <MobileHeroSupport />
        <ElfSection />
        <ProcessSection />
        <GallerySection />
        <ServicesSection />
        <ReviewsSection />
        <QuoteSection />
      </main>
      <FAQSection />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Switch>
          <Route path="/admin/login" component={AdminLogin} />
          <Route path="/admin/dashboard" component={AdminDashboard} />
          <Route path="/" component={HomePage} />
        </Switch>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;