import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import mosqueLogo from "../../public/logo.png";


export default function Navbar() {
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Payments", path: "/payment" },
        { name: "Contact", path: "/contact" },
        { name: "Information", path: "/information" }, // ✅ ADD THIS
    ];

    return (
        <header className="fixed top-0 inset-x-0 z-50 flex justify-center p-3 md:p-5">
            <nav className={`
                pointer-events-auto transition-all duration-500 ease-in-out
                flex items-center justify-between
                px-4 md:px-8 h-14 md:h-16 rounded-2xl border
                ${scrolled
                ? "w-full max-w-5xl bg-white/80 backdrop-blur-xl border-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
                : "w-full max-w-7xl bg-white border-transparent shadow-none"
            }
            `}>

                {/* LOGO SECTION */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="relative flex items-center justify-center">
                        {/* Soft Glow Effect behind logo */}
                        <div
                            className="absolute inset-0 bg-green-500 blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"/>

                        <img
                            src="/logo.png" // Replace with your image path
                            alt="Masjid Logo"
                            className="w-8 h-8 md:w-10 md:h-10 object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                    </div>

                    <div className="flex flex-col border-l border-gray-100 pl-3">
                        <span className="font-bold text-gray-900 text-sm md:text-base tracking-tighter leading-none">
                            Muhiyaddeen Jummah Masjid
                        </span>
                        <span
                            className="text-[9px] md:text-[10px] text-gray-400 font-medium uppercase tracking-[0.15em] mt-0.5">
                            Koledanda, Weligama.
                        </span>
                    </div>
                </Link>

                {/* DESKTOP NAV (Pill Style) */}
                <div className="hidden md:flex items-center bg-gray-50 p-1 rounded-full border border-gray-100">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`
                                    relative px-6 py-2 text-[13px] font-bold transition-all duration-300 rounded-full
                                    ${isActive ? "text-white" : "text-gray-500 hover:text-gray-900"}
                                `}
                            >
                                {isActive && (
                                    <div
                                        className="absolute inset-0 bg-green-600 rounded-full shadow-lg shadow-green-200 z-0"/>
                                )}
                                <span className="relative z-10">{item.name}</span>
                            </Link>
                        );
                    })}
                </div>

                {/* ACTION BUTTON */}
                <div className="flex items-center gap-4">
                    <Link
                        to="/payment"
                        className="hidden md:flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-xl text-xs font-black transition-all hover:translate-y-[-2px] active:translate-y-0 shadow-lg shadow-green-100"
                    >
                        PAY ONLINE
                    </Link>

                    {/* MOBILE TOGGLE */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden flex flex-col gap-1.5 p-2"
                    >
                        <div
                            className={`h-0.5 w-6 bg-gray-800 transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`}/>
                        <div className={`h-0.5 w-6 bg-gray-800 transition-all ${isOpen ? "opacity-0" : ""}`}/>
                        <div
                            className={`h-0.5 w-6 bg-gray-800 transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}/>
                    </button>
                </div>
            </nav>

            {/* MOBILE OVERLAY */}
            <div className={`
                fixed inset-x-4 top-24 bg-white/95 backdrop-blur-3xl rounded-[2rem] border border-white/50 shadow-[0_30px_60px_rgba(0,0,0,0.15)] p-8 transition-all duration-500 md:hidden
                ${isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}
            `}>
                <div className="flex flex-col gap-6 items-center">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className={`text-xl font-bold ${location.pathname === item.path ? "text-green-600" : "text-gray-400"}`}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Link
                        to="/payment"
                        onClick={() => setIsOpen(false)} // ✅ ADD THIS
                        className="w-full bg-green-600 text-white text-center py-5 rounded-2xl font-black text-lg shadow-xl shadow-green-200"
                    >
                        PAY ONLINE
                    </Link>
                    
                </div>
            </div>
        </header>
    );
}