import { Route, Routes, Navigate } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/Home";
import NotFoundPage from "./pages/NotFoundPage";
import HelpPage from "./pages/Help";
import HexBoxPage from "./pages/HexBox";
import HexBoxTravelPage from "./pages/HexBoxTravel";
import VPNPage from "./pages/VPN";
import KitsPage from "./pages/Kits";
import BlogPost from "./pages/BlogPost";
import BlogIndex from "./pages/BlogIndex";
import TagsIndex from "./pages/TagsIndex";
import TagPosts from "./pages/TagPosts";

import ConsultingPage from "./pages/Consulting";
import EventsPage from "./pages/Events";
import ProductsPage from "./pages/Products";
import AboutPage from "./pages/About";
import SignupPage from "./pages/Signup";
import PortfolioPage from "./pages/Portfolio";
import ManufacturingPage from "./pages/Manufacturing";
import WebsitesPage from "./pages/Websites";
import MissionPage from "./pages/Mission";
import ContactPage from "./pages/Contact";
import SupportPage from "./pages/Support";
import PrivacyPage from "./pages/Privacy";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/consulting" element={<ConsultingPage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/manufacturing" element={<ManufacturingPage />} />
      <Route path="/websites" element={<WebsitesPage />} />
      <Route path="/mission" element={<MissionPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/help" element={<HelpPage />} />
      <Route path="/hexbox" element={<HexBoxPage />} />
      <Route path="/hexbox/travel" element={<HexBoxTravelPage />} />
      <Route path="/unit" element={<Navigate to="/hexbox" replace />} />
      <Route path="/photos" element={<Navigate to="/hexbox" replace />} />
      <Route path="/vpn" element={<VPNPage />} />
      <Route path="/kits" element={<KitsPage />} />
      <Route path="/blog" element={<BlogIndex />} />
      <Route path="/blog/tags" element={<TagsIndex />} />
      <Route path="/blog/tags/:tag" element={<TagPosts />} />
      <Route path="/blog/:year/:month/:slug" element={<BlogPost />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
