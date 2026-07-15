import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import DemoMaisonLumiere from "./pages/demos/MaisonLumiere.tsx";
import DemoSakura from "./pages/demos/Sakura.tsx";
import DemoStudioMinuit from "./pages/demos/StudioMinuit.tsx";

const App = () => (
  <>
    <Toaster />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/demo/maison-lumiere" element={<DemoMaisonLumiere />} />
        <Route path="/demo/sakura" element={<DemoSakura />} />
        <Route path="/demo/studio-minuit" element={<DemoStudioMinuit />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </>
);

export default App;
