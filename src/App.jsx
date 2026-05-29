import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToHash from "./components/ScrollToHash";
import { LanguageProvider } from "./context/LanguageContext";
import Home from "./pages/Home";
import Buy from "./pages/Buy";
import Compatibility from "./pages/Compatibility";

function HomePage() {
  return (
    <LanguageProvider pageTitleKey="__title">
      <Home />
    </LanguageProvider>
  );
}

function BuyPage() {
  return (
    <LanguageProvider pageTitleKey="buy_page_title">
      <Buy />
    </LanguageProvider>
  );
}

function CompatibilityPage() {
  return (
    <LanguageProvider pageTitleKey="compat_page_title">
      <Compatibility />
    </LanguageProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/buy" element={<BuyPage />} />
        <Route path="/compatibility" element={<CompatibilityPage />} />
      </Routes>
    </BrowserRouter>
  );
}
