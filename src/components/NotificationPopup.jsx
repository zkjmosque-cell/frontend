import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Zap } from "lucide-react";
import axios from "axios";

const PremiumNotice = () => {
    const [show, setShow] = useState(false);
    const [notice, setNotice] = useState(null);
    const navigate = useNavigate();
    const hasFetched = useRef(false);

    useEffect(() => {
        if (hasFetched.current) return;
        hasFetched.current = true;

        const fetchLatest = async () => {
            try {
                const API = import.meta.env.VITE_API_URL;
                const res = await axios.get(`${API}/posts/latest-notice`);

                if (res.data && !sessionStorage.getItem("popupShown")) {
                    setNotice(res.data);
                    setTimeout(() => setShow(true), 1000);
                    sessionStorage.setItem("popupShown", "true");
                }
            } catch (err) {
                console.error("API Error:", err);
            }
        };

        fetchLatest();
    }, []);

    // Clean close function
    const closePopup = (e) => {
        e.stopPropagation();
        setShow(false);
    };

    if (!notice) return null;

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    className="fixed bottom-8 right-8 z-[9999] w-[380px]"
                >
                    <div className="relative overflow-hidden rounded-[24px] border border-white/40 bg-white/90 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.15)] backdrop-blur-md">

                        {/* Top Close Button - Fixed */}
                        <button
                            onClick={closePopup}
                            className="absolute right-5 top-5 z-10 p-1 text-gray-400 transition-all hover:rotate-90 hover:text-gray-900"
                        >
                            <X size={20} />
                        </button>

                        <div className="flex gap-4">
                            {/* Icon Wrapper */}
                            <div className="relative shrink-0">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#059669] text-white shadow-lg shadow-emerald-100">
                                    <Zap size={26} fill="white" />
                                </div>
                                <span className="absolute -right-1 -top-1 flex h-4 w-4">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-white bg-emerald-500"></span>
                                </span>
                            </div>

                            {/* Text Content */}
                            <div className="flex-1 pt-1">
                                <div className="mb-1 flex items-center gap-2">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#059669]">
                                        New Update
                                    </span>
                                    <span className="h-1 w-1 rounded-full bg-gray-300" />
                                    <span className="text-[11px] font-medium text-gray-400">Just now</span>
                                </div>
                                <h3 className="text-[18px] font-bold leading-tight text-gray-900">
                                    {notice.title}
                                </h3>
                                <p className="mt-1 text-[14px] leading-relaxed text-gray-500 line-clamp-2">
                                    {notice.content}
                                </p>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="my-5 h-[1px] w-full bg-gray-100" />

                        {/* Bottom Actions */}
                        <div className="flex items-center justify-between">
                            <button
                                onClick={closePopup}
                                className="text-[13px] font-bold text-gray-400 transition-colors hover:text-gray-600"
                            >
                                Not now
                            </button>
                            <button
                                onClick={() => {
                                    setShow(false);
                                    navigate(notice.type === "notice" ? "/notice" : "/information");
                                }}
                                className="flex items-center gap-2 rounded-xl bg-[#ecfdf5] px-5 py-2.5 text-[14px] font-bold text-[#065f46] transition-all hover:bg-[#059669] hover:text-white group"
                            >
                                View details
                                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default PremiumNotice;