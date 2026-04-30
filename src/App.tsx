import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import BookingQuote from "./pages/BookingQuote";
import FAQ from "./pages/FAQ";
import ContactUs from "./pages/ContactUs";
import PaymentSuccess from "./pages/PaymentSuccess";
import BookingSuccess from "./pages/BookingSuccess";
import UpdateCard from "./pages/UpdateCard";
import NotFound from "./pages/NotFound";
import QuoteSubmitted from "./pages/QuoteSubmitted";
import HouseCleaningSuburb from "./pages/HouseCleaningSuburb";
import BondCleaningSuburb from "./pages/BondCleaningSuburb";
import BondCleaningPenrith from "./pages/BondCleaningPenrith";
import SocialLanding from "./pages/SocialLanding";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/booking" element={<BookingQuote />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/booking-success" element={<BookingSuccess />} />
          <Route path="/booking/update-card" element={<UpdateCard />} />
          <Route path="/quote-submitted" element={<QuoteSubmitted />} />
          <Route path="/social" element={<SocialLanding />} />
          {/* Dynamic suburb pages */}
          <Route path="/house-cleaning/:suburb" element={<HouseCleaningSuburb />} />
          <Route path="/bond-cleaning/:suburb" element={<BondCleaningSuburb />} />
          {/* Static area page for Penrith and Surrounding Area */}
          <Route path="/bond-cleaning/penrith-and-surrounding-area" element={<BondCleaningPenrith />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
