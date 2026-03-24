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
    const autoCloseTimer = useRef(null);

    useEffect(() => {
        // Prevent double-fetching in React Strict Mode
        if (hasFetched.current) return;
        hasFetched.current = true;

        const fetchLatest = async () => {
            try {
                const API = import.meta.env.VITE_API_URL;
                const res = await axios.get(`${API}/posts/latest-notice`);

                // Only show if we have data and it hasn't been shown in this session
                if (res.data && !sessionStorage.getItem("popupShown")) {
                    const createdTime = new Date(res.data.createdAt).getTime();
                    const now = new Date().getTime();

                    const diffInHours = (now - createdTime) / (1000 * 60 * 60);

                    // Only show after 24 hours
                    if (diffInHours <= 24 && !sessionStorage.getItem("popupShown")) {
                        setNotice(res.data);

                        setTimeout(() => {
                            setShow(true);

                            autoCloseTimer.current = setTimeout(() => {
                                setShow(false);
                            }, 8000);
                        }, 800);

                        sessionStorage.setItem("popupShown", "true");
                    }
                }
            } catch (err) {
                console.error("API Error:", err);
            }
        };

        fetchLatest();

        // Cleanup: Clear timer if component unmounts
        return () => {
            if (autoCloseTimer.current) clearTimeout(autoCloseTimer.current);
        };
    }, []);

    const closePopup = (e) => {
        e?.stopPropagation();
        // Clear timer if closed manually to avoid background execution
        if (autoCloseTimer.current) clearTimeout(autoCloseTimer.current);
        setShow(false);
    };

    if (!notice) return null;

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    className="fixed bottom-6 left-4 right-4 z-[9999] mx-auto w-full max-w-[350px] sm:right-8 sm:left-auto sm:mx-0 sm:w-[380px]"
                >
                    {/* Glass Container */}
                    <div className="relative overflow-hidden rounded-[28px] border border-white/50 bg-white/40 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.1)] backdrop-blur-xl">

                        {/* Subtle Green Glow */}
                        <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />

                        {/* Close Button */}
                        <button
                            onClick={closePopup}
                            className="absolute right-4 top-4 z-10 p-1 text-black transition-transform hover:scale-110 active:scale-90"
                        >
                            <X size={20} strokeWidth={2.5} />
                        </button>

                        <div className="flex items-start gap-4">
                            {/* Icon Wrapper */}
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#059669] text-white shadow-lg shadow-emerald-200/50">
                                <Zap size={22} fill="white" />
                            </div>

                            <div className="flex-1 pt-0.5">
                                {/* Header */}
                                <div className="mb-1 flex items-center leading-none">
                                    <span className="text-[11px] font-black uppercase tracking-[0.1em] text-[#059669]">
                                        Latest Update
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="pr-6 text-[17px] font-black leading-[1.3] tracking-tight text-black sm:text-[18px]">
                                    {notice.title}
                                </h3>

                                {/* Content */}
                                <p className="mt-1 text-[13.5px] font-extrabold leading-relaxed text-black/90 line-clamp-2">
                                    {notice.content}
                                </p>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="my-4 h-[1px] w-full bg-black/10" />

                        {/* Action Area */}
                        <div className="flex items-center justify-between">
                            <button
                                onClick={closePopup}
                                className="px-1 text-[14px] font-black tracking-tight text-black/40 hover:text-black"
                            >
                                Not now
                            </button>

                            <button
                                onClick={() => {
                                    if (autoCloseTimer.current) clearTimeout(autoCloseTimer.current);
                                    setShow(false);
                                    navigate(notice.type === "notice" ? "/notice" : "/information");
                                }}
                                className="flex items-center gap-2 rounded-full bg-[#059669] px-6 py-2.5 text-[14px] font-black text-white shadow-lg shadow-emerald-500/20 hover:bg-[#047857] active:scale-95 transition-all"
                            >
                                View
                                <ArrowRight size={16} strokeWidth={3} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default PremiumNotice;