import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <div className="fixed bottom-0 left-0 right-0 z-[100] bg-background/80 backdrop-blur-sm border-t border-border/40 py-1 text-center pointer-events-none">
        <p className="font-sans text-[10px] text-muted-foreground italic opacity-70">
          (This is a demo website showing work from Devansh Digital Studio)
        </p>
      </div>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
