import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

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
        { name: "Statics", path: "/stats" },
        // { name: "Live TV Board", path: "/tv" },
       { name: "Our History", path: "/history" },

        { name: "Events", path: "/information" },
        { name: "Notice", path: "/notice" },
       // { name: "Payments", path: "/payment" },
        { name: "Contact", path: "/contact" },
        { name: "About Us", path: "/about" },



    ];

    return (
        <header className="fixed top-0 inset-x-0 z-[100] flex justify-center p-2 md:p-4 transition-all duration-500">
            <nav className={`
    pointer-events-auto transition-all duration-500 ease-in-out transform
    flex items-center justify-between
    ${scrolled ? "px-4 ${scrolled ? \"h-12\" : \"h-14 md:h-16\"}" : "px-6 md:px-8 h-14 md:h-16"}
    rounded-2xl border
    ${scrolled
                ? "w-full max-w-7xl bg-white/90 backdrop-blur-md border-gray-200 shadow-lg"
                : "w-full max-w-7xl bg-white border-gray-100 shadow-sm"
            }
`}>

                {/* LOGO SECTION - Smaller & Sleeker */}
                <Link to="/" className="flex items-center gap-2.5 group">
                    <div className="relative flex items-center justify-center shrink-0">
                        <img
                            src="/logo.png"
                            alt="Logo"
                            className="w-6 h-6 md:w-7 md:h-7 object-contain transition-transform duration-500 group-hover:rotate-[10deg]"
                        />
                    </div>

                    <div className="flex flex-col border-l border-slate-100 pl-2.5">
                        <span
                            className="font-black text-slate-900 text-[11px] md:text-[13px] tracking-tighter leading-none uppercase italic">
                            Zaviyathul Khairiya <span className="text-emerald-600">Jumua'h Masjid</span>
                        </span>
                        <span
                            className="text-[8px] md:text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-0.5">
                            Mattakkuliya, Colombo 15
                        </span>
                    </div>
                </Link>

                {/* DESKTOP NAV (Advanced Compact Pill) */}
                <div className="hidden lg:flex items-center bg-slate-50/50 p-1 rounded-full border border-slate-100/50">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`
                                    relative px-4 py-1.5 text-[11px] font-black uppercase tracking-wider transition-all duration-300 rounded-full
                                    ${isActive ? "text-white" : "text-slate-500 hover:text-emerald-600"}
                                `}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="navAction"
                                        className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full shadow-lg shadow-emerald-200 z-0"
                                    />
                                )}
                                <span className="relative z-10">{item.name}</span>
                            </Link>
                        );
                    })}
                </div>

                {/* ACTION BUTTON - Ultra Compact */}
                <div className="flex items-center gap-3">
                    <Link
                        to="/payment"
                        className="hidden md:block bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-emerald-100 active:scale-95"
                    >
                        Pay Online
                    </Link>

                    {/* MOBILE TOGGLE - Cleaner Hamburger */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden flex flex-col gap-1 p-1.5 hover:bg-slate-50 rounded-lg transition-colors"
                    >
                        <div
                            className={`h-[1.5px] w-5 bg-slate-900 transition-all ${isOpen ? "rotate-45 translate-y-1.5" : ""}`}/>
                        <div
                            className={`h-[1.5px] w-4 bg-slate-900 ml-auto transition-all ${isOpen ? "opacity-0" : ""}`}/>
                        <div
                            className={`h-[1.5px] w-5 bg-slate-900 transition-all ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`}/>
                    </button>
                </div>
            </nav>

            {/* MOBILE OVERLAY - Clean Modern Stack */}
            <div className={`
                fixed inset-x-3 top-[4.5rem] bg-white/95 backdrop-blur-2xl rounded-[1.5rem] border border-slate-100 shadow-2xl p-6 transition-all duration-500 lg:hidden z-[110]
                ${isOpen ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-4 scale-95 pointer-events-none"}
            `}>
                <div className="flex flex-col gap-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className={`px-4 py-3 rounded-xl text-sm font-bold transition-colors ${location.pathname === item.path ? "bg-emerald-50 text-emerald-600" : "text-slate-500 hover:bg-slate-50"}`}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <div className="pt-4 mt-2 border-t border-slate-50">
                        <Link
                            to="/payment"
                            onClick={() => setIsOpen(false)}
                            className="w-full bg-emerald-600 text-white flex items-center justify-center py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-emerald-100"
                        >
                            Contribute Now
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}