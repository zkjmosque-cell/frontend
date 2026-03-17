import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Payment from "./pages/Payment";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Information from "./pages/Information";
import BackToTop from"./components/BackToTop.jsx";

export default function App() {
  return (
      <BrowserRouter>
          <ScrollToTop /> {/* ✅ ADD HERE */}
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/payment" element={<Payment />} />
            <Route path="/information" element={<Information />} />
        </Routes>
        <Footer />
          <BackToTop />
      </BrowserRouter>

  );
}