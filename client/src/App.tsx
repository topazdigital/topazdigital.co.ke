import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import AdminGuard from "./components/AdminGuard";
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
import Work from "./pages/Work";
import Contact from "./pages/Contact";
import Quote from "./pages/Quote";
import Reviews from "./pages/Reviews";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Cart from "./pages/Cart";
import Track from "./pages/Track";
import Downloads from "./pages/Downloads";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import ReturnPolicy from "./pages/ReturnPolicy";
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminOrders from "./pages/admin/Orders";
import AdminApplications from "./pages/admin/Applications";
import AdminBlogs from "./pages/admin/Blogs";
import AdminProducts from "./pages/admin/Products";
import AdminServices from "./pages/admin/Services";
import AdminCyber from "./pages/admin/Cyber";
import AdminMessages from "./pages/admin/Messages";
import AdminSeo from "./pages/admin/Seo";
import AdminSettings from "./pages/admin/Settings";
import AdminServiceOrders from "./pages/admin/ServiceOrders";

const guarded = (page: JSX.Element) => <AdminGuard>{page}</AdminGuard>;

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
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/track" element={<Track />} />
        <Route path="/downloads" element={<Downloads />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/return-policy" element={<ReturnPolicy />} />
      </Route>

      {/* Admin area: every page is guarded and kept out of search engines. */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={guarded(<AdminDashboard />)} />
      <Route path="/admin/orders" element={guarded(<AdminOrders />)} />
      <Route path="/admin/service-orders" element={guarded(<AdminServiceOrders />)} />
      <Route path="/admin/applications" element={guarded(<AdminApplications />)} />
      <Route path="/admin/blogs" element={guarded(<AdminBlogs />)} />
      <Route path="/admin/products" element={guarded(<AdminProducts />)} />
      <Route path="/admin/services" element={guarded(<AdminServices />)} />
      <Route path="/admin/cyber" element={guarded(<AdminCyber />)} />
      <Route path="/admin/messages" element={guarded(<AdminMessages />)} />
      <Route path="/admin/seo" element={guarded(<AdminSeo />)} />
      <Route path="/admin/settings" element={guarded(<AdminSettings />)} />
    </Routes>
  );
}
