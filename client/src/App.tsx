import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Cyber from "./pages/Cyber";
import CyberDetail from "./pages/CyberDetail";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Hosting from "./pages/Hosting";
import Domains from "./pages/Domains";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminProducts from "./pages/admin/Products";
import AdminServices from "./pages/admin/Services";
import AdminCyber from "./pages/admin/Cyber";
import AdminMessages from "./pages/admin/Messages";
import AdminSeo from "./pages/admin/Seo";
import AdminSettings from "./pages/admin/Settings";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/cyber" element={<Cyber />} />
        <Route path="/cyber/:slug" element={<CyberDetail />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:slug" element={<ProductDetail />} />
        <Route path="/hosting" element={<Hosting />} />
        <Route path="/domains" element={<Domains />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/products" element={<AdminProducts />} />
      <Route path="/admin/services" element={<AdminServices />} />
      <Route path="/admin/cyber" element={<AdminCyber />} />
      <Route path="/admin/messages" element={<AdminMessages />} />
      <Route path="/admin/seo" element={<AdminSeo />} />
      <Route path="/admin/settings" element={<AdminSettings />} />
    </Routes>
  );
}