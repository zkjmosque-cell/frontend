import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, X, Calendar, Inbox } from "lucide-react";
import NoticeAdBar from "../components/NoticeAdBar";
import API from "../services/api";

// --- NEW LOADER COMPONENT ---
function Loader() {
    return (
        <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="flex space-x-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce"></div>
            </div>
            <p className="text-emerald-600 font-medium animate-pulse">
                Loading Notices...
            </p>
        </div>
    );
}

export default function Notice() {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedIndex, setSelectedIndex] = useState(null);

    // State to track IDs of notices that have been "read"
    const [readNoticeIds, setReadNoticeIds] = useState(new Set());

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        try {
            const res = await API.get("/posts/notices");
            setNotices(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Helper to open modal and mark as read
    const handleOpenNotice = (index, id) => {
        setSelectedIndex(index);
        setReadNoticeIds((prev) => new Set(prev).add(id));
    };

    const currentNotice =
        selectedIndex !== null ? notices[selectedIndex] : null;

    return (
        <div className="min-h-screen bg-[#FDFDFF] pt-12 md:pt-16">

            {/* 🔥 CONTENT */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">

                {/* HEADER */}
                <div className="text-center mb-6">
                    <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 italic">
                        Latest <span className="text-emerald-600">Notices</span>
                    </h1>
                </div>

                {/* CONTENT */}
                {loading ? (
                    <Loader />
                ) : notices.length === 0 ? (
                    <div className="text-center py-32">
                        <Inbox className="mx-auto text-gray-300 mb-4" size={48} />
                        <p className="text-gray-500 font-bold">No notices found</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                        {notices.map((notice, index) => (
                            <NoticeCard
                                key={notice._id}
                                notice={notice}
                                isRead={readNoticeIds.has(notice._id)}
                                onReadMore={() => handleOpenNotice(index, notice._id)}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* 🔥 FIXED AD BAR */}
            <div className="fixed bottom-0 left-0 w-full z-50 backdrop-blur-md">
                <NoticeAdBar />
            </div>

            {/* 🔥 MODAL */}
            <AnimatePresence>
                {currentNotice && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-4"
                    >
                        <button
                            onClick={() => setSelectedIndex(null)}
                            className="absolute top-5 right-5 text-white hover:scale-110 transition-transform"
                        >
                            <X size={24} />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white max-w-2xl w-full rounded-2xl p-4 md:p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
                        >
                            <h2 className="text-xl md:text-2xl font-bold mb-3 text-black">
                                {currentNotice.title}
                            </h2>

                            <p className="text-gray-400 text-sm mb-4 flex items-center gap-2">
                                <Calendar size={14} />
                                {new Date(currentNotice.createdAt).toDateString()}
                            </p>

                            <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                                {currentNotice.content}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* CARD COMPONENT */
function NoticeCard({ notice, onReadMore, isRead }) {
    return (
        <div className="relative rounded-2xl p-[1px] bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="bg-gradient-to-br from-[#f0fdf4] to-[#d1fae5] rounded-2xl p-4 md:p-5 h-full flex flex-col">
                <h3 className={`font-bold text-base md:text-lg mb-2 transition-colors duration-300 ${
                    isRead ? "text-black" : "text-slate-600"
                }`}>
                    {notice.title}
                </h3>

                <p className="text-xs text-emerald-700 mb-2 font-medium">
                    {new Date(notice.createdAt).toDateString()}
                </p>

                <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                    {notice.content}
                </p>

                <button
                    onClick={onReadMore}
                    className="mt-auto text-emerald-800 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                >
                    Read Full Notice <ChevronRight size={16} />
                </button>
            </div>
        </div>
    );
}