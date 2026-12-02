import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Projects from "./pages/Projects.tsx";
import BankingCaseStudy from "./pages/BankingCaseStudy.tsx";
import NirmaanUiCaseStudy from "./pages/NirmaanUiCaseStudy.tsx";
import AnimeCaseStudy from "./pages/AnimeCaseStudy.tsx";
import MentalHealthCaseStudy from "./pages/MentalHealthCaseStudy.tsx";
import SchedulyCaseStudy from "./pages/SchedulyCaseStudy.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/banking" element={<BankingCaseStudy />} />
          <Route path="/projects/nirmaan" element={<NirmaanUiCaseStudy />} />
          <Route path="/projects/anime" element={<AnimeCaseStudy />} />
          <Route path="/projects/mental-health" element={<MentalHealthCaseStudy />} />
          <Route path="/projects/scheduly" element={<SchedulyCaseStudy />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
