import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Payment from "./pages/Payment";
import PaymentStatus from "./pages/PaymentStatus";
import Information from "./pages/Information";
import NotificationPopup from "./components/NotificationPopup";
import RefundPolicy from "./pages/policies/RefundPolicy";
import PrivacyPolicy from "./pages/policies/PrivacyPolicy";
import TermsConditions from "./pages/policies/TermsConditions";
import History from "./pages/History";
import Stats from "./pages/Stats";
import TVDisplay from "./pages/TVDisplay";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop.jsx";
import BackToTop from "./components/BackToTop.jsx";
import Notice from "./pages/Notice";

function MainContent() {
    const location = useLocation();
    const isTV = location.pathname.startsWith("/tv") || location.pathname.startsWith("/live-board");

    if (isTV) {
        return (
            <Routes>
                <Route path="/tv" element={<TVDisplay />} />
                <Route path="/live-board" element={<TVDisplay />} />
            </Routes>
        );
    }

    return (
        <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />

            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/history" element={<History />} />
                    <Route path="/stats" element={<Stats />} />
                    <Route path="/payment" element={<Payment />} />
                    <Route path="/payment-status" element={<PaymentStatus />} />
                    <Route path="/payment-success" element={<PaymentStatus />} />
                    <Route path="/payment/success" element={<PaymentStatus />} />
                    <Route path="/success" element={<PaymentStatus />} />
                    <Route path="/information" element={<Information />} />
                    <Route path="/notice" element={<Notice />} />
                    <Route path="/refund-policy" element={<RefundPolicy />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/terms-and-conditions" element={<TermsConditions />} />
                    <Route path="/tv" element={<TVDisplay />} />
                    <Route path="/live-board" element={<TVDisplay />} />
                </Routes>
            </main>

            <Footer />
        </div>
    );
}

export default function App() {
    return (

        <div className="relative min-h-screen bg-gradient-to-br from-white via-emerald-50/40 to-emerald-100/30 overflow-x-hidden">

            {/* 🌙 GLOBAL ISLAMIC PATTERN OVERLAY */}
            <div
                className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l2.121 2.121L30 4.243l-2.121-2.122L30 0zM0 30l2.121-2.121L4.243 30l-2.122 2.121L0 30zm60 0l-2.121 2.121L55.757 30l2.122-2.121L60 30zM30 60l-2.121-2.121L30 55.757l2.121 2.122L30 60zM15 15l2.121-2.121L19.243 15l-2.122 2.121L15 15zm30 0l2.121 2.121L42.879 15l2.122-2.121L45 15zM15 45l-2.121-2.121L15 40.757l2.121 2.122L15 45zm30 0l2.121 2.121L47.121 45l-2.121-2.122L45 45z' fill='%20065f46' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                    maskImage: 'linear-gradient(to bottom, black, transparent)'
                }}
            ></div>

            {/* 🌿 SOFT RADIAL GLOW */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.12),transparent_70%)]"></div>

            {/* ✨ AMBIENT LIGHT MIST (Decorative Blobs) */}
            <div className="pointer-events-none absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-200/20 blur-[120px] animate-pulse"></div>
            <div className="pointer-events-none absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-emerald-300/10 blur-[100px]"></div>

            <BrowserRouter>
                <NotificationPopup />
                <ScrollToTop />

                <MainContent />

                <BackToTop />
            </BrowserRouter>
        </div>
    );
}