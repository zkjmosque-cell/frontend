import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Zap } from "lucide-react";
import axios from "axios";

const PremiumNotice = () => {
    const [show, setShow] = useState(false);
    const [notice, setNotice] = useState(null);

    const navigate = useNavigate();
    const location = useLocation(); // ✅ track route
    const hasFetched = useRef(false);

    useEffect(() => {
        // ✅ Only run on HOME page
        if (location.pathname !== "/") return;

        if (hasFetched.current) return;
        hasFetched.current = true;

        const fetchLatest = async () => {
            try {
                const API = import.meta.env.VITE_API_URL;
                const res = await axios.get(`${API}/posts/latest-notice`);

                if (res.data && !sessionStorage.getItem("popupShown")) {
                    setNotice(res.data);

                    setTimeout(() => setShow(true), 800);

                    sessionStorage.setItem("popupShown", "true");
                }
            } catch (err) {
                console.error("API Error:", err);
            }
        };

        fetchLatest();
    }, [location.pathname]); // ✅ important

    const closePopup = (e) => {
        e?.stopPropagation();
        setShow(false);
    };

    if (!notice) return null;

    return (
        <AnimatePresence>
            {show && (
                <div
                    className="fixed inset-0 z-[9999]"
                    onClick={closePopup} // ✅ click outside closes
                >
                    <motion.div
                        onClick={(e) => e.stopPropagation()} // ✅ prevent inside click close
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed bottom-4 left-4 right-4 mx-auto max-w-[400px] sm:bottom-8 sm:right-8 sm:left-auto sm:mx-0 sm:w-[380px]"
                    >
                        <div className="relative overflow-hidden rounded-[24px] border border-white/40 bg-white/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.15)] backdrop-blur-md sm:p-6">

                            {/* Close */}
                            <button
                                onClick={closePopup}
                                className="absolute right-4 top-4 p-2 text-gray-400 hover:text-gray-900"
                            >
                                <X size={20} />
                            </button>

                            <div className="flex gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#059669] text-white">
                                    <Zap size={22} fill="white" />
                                </div>

                                <div className="flex-1">
                  <span className="text-xs font-bold text-[#059669]">
                    New Update
                  </span>

                                    <h3 className="text-[16px] font-bold text-gray-900">
                                        {notice.title}
                                    </h3>

                                    <p className="text-sm text-gray-500 line-clamp-2">
                                        {notice.content}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex justify-between">
                                <button onClick={closePopup} className="text-gray-400">
                                    Not now
                                </button>

                                <button
                                    onClick={() => {
                                        setShow(false);

                                        navigate(
                                            notice.type === "notice"
                                                ? "/notice"
                                                : "/information"
                                        );
                                    }}
                                    className="flex items-center gap-2 bg-[#ecfdf5] px-4 py-2 rounded-xl"
                                >
                                    View details <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default PremiumNotice;