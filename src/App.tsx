import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { ProductsPage } from "./pages/ProductsPage";
import { RawMaterialsPage } from "./pages/RawMaterialsPage";
import { ProductionPage } from "./pages/ProductionPage";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <BrowserRouter>
      <div className="h-screen flex flex-col bg-slate-100">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl w-full mx-auto px-6 py-8">
            <Routes>
              <Route path="/" element={<ProductsPage />} />
              <Route path="/raw-materials" element={<RawMaterialsPage />} />
              <Route path="/production" element={<ProductionPage />} />
            </Routes>
          </div>
        </main>
        <Toaster position="top-right" richColors />
      </div>
    </BrowserRouter>
  );
}

export default App;
