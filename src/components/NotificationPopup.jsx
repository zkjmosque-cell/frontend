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
                    // Shorter delay for better UX on mobile
                    setTimeout(() => setShow(true), 800);
                    sessionStorage.setItem("popupShown", "true");
                }
            } catch (err) {
                console.error("API Error:", err);
            }
        };

        fetchLatest();
    }, []);

    const closePopup = (e) => {
        e?.stopPropagation();
        setShow(false);
    };

    if (!notice) return null;

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    // Mobile: Bottom Center | Desktop: Bottom Right
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    className="fixed bottom-4 left-4 right-4 z-[9999] mx-auto max-w-[400px] sm:bottom-8 sm:right-8 sm:left-auto sm:mx-0 sm:w-[380px]"
                >
                    <div className="relative overflow-hidden rounded-[24px] border border-white/40 bg-white/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.15)] backdrop-blur-md sm:p-6">

                        {/* Close Button - Increased touch target for mobile */}
                        <button
                            onClick={closePopup}
                            className="absolute right-4 top-4 z-10 p-2 text-gray-400 transition-all hover:rotate-90 hover:text-gray-900 active:scale-95"
                        >
                            <X size={20} />
                        </button>

                        <div className="flex flex-row items-start gap-4">
                            {/* Icon Wrapper - Hidden on very small screens to save space if needed,
                                but kept here for the "premium" look */}
                            <div className="relative shrink-0">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#059669] text-white shadow-lg shadow-emerald-100 sm:h-14 sm:w-14">
                                    <Zap size={22} fill="white" className="sm:size-[26px]" />
                                </div>
                                <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 sm:h-4 sm:w-4">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 sm:h-4 sm:w-4"></span>
                                </span>
                            </div>

                            {/* Text Content */}
                            <div className="flex-1 pt-0.5">
                                <div className="mb-1 flex items-center gap-2">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669] sm:text-[11px]">
                                        New Update
                                    </span>
                                    <span className="h-1 w-1 rounded-full bg-gray-300" />
                                    <span className="text-[10px] font-medium text-gray-400 sm:text-[11px]">Just now</span>
                                </div>
                                <h3 className="pr-6 text-[16px] font-bold leading-tight text-gray-900 sm:pr-0 sm:text-[18px]">
                                    {notice.title}
                                </h3>
                                <p className="mt-1 text-[13px] leading-relaxed text-gray-500 line-clamp-2 sm:text-[14px]">
                                    {notice.content}
                                </p>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="my-4 h-[1px] w-full bg-gray-100 sm:my-5" />

                        {/* Bottom Actions */}
                        <div className="flex items-center justify-between gap-3">
                            <button
                                onClick={closePopup}
                                className="px-2 py-1 text-[13px] font-bold text-gray-400 transition-colors hover:text-gray-600"
                            >
                                Not now
                            </button>
                            <button
                                onClick={() => {
                                    setShow(false);
                                    navigate(notice.type === "notice" ? "/notice" : "/information");
                                }}
                                className="group flex items-center gap-2 rounded-xl bg-[#ecfdf5] px-4 py-2 text-[13px] font-bold text-[#065f46] transition-all hover:bg-[#059669] hover:text-white active:scale-95 sm:px-5 sm:py-2.5 sm:text-[14px]"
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