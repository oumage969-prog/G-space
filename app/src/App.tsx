import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DefaultProviders } from "./components/providers/default.tsx";
import AuthCallback from "./pages/auth/Callback.tsx";
import NotFound from "./pages/NotFound.tsx";
import AppLayout from "./components/layout/app-layout.tsx";
import HomePage from "./pages/home/page.tsx";
import ProductsPage from "./pages/products/page.tsx";
import CloudPage from "./pages/products/cloud/page.tsx";
import AIPage from "./pages/products/ai/page.tsx";
import GamingPage from "./pages/products/gaming/page.tsx";
import SolutionsPage from "./pages/solutions/page.tsx";
import AboutPage from "./pages/about/page.tsx";
import SearchPage from "./pages/search/page.tsx";
import SupportPage from "./pages/support/page.tsx";
import DevelopersPage from "./pages/developers/page.tsx";
import AppsPage from "./pages/apps/page.tsx";

export default function App() {
  return (
    <DefaultProviders>
      <BrowserRouter>
        <Routes>
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/cloud" element={<CloudPage />} />
            <Route path="/products/ai" element={<AIPage />} />
            <Route path="/products/gaming" element={<GamingPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/developers" element={<DevelopersPage />} />
            <Route path="/apps" element={<AppsPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </DefaultProviders>
  );
}
