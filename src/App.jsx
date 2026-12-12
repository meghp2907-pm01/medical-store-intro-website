
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Products from "./Pages/Products";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";
import AdminLogin from "./Pages/AdminLogin";
import Dashboard from "./Pages/Dashboard";
import AdminProducts from "./Pages/AdminProducts";
import AdminCompanies from "./Pages/AdminCompanies"; 
import AdminEnquiries from "./Pages/AdminEnquiries";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
         <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/companies" element={<AdminCompanies />}/>
          <Route path="/admin/enquiries" element={<AdminEnquiries />}/>
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;