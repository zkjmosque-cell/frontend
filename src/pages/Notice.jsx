import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, ChevronRight, X, Calendar, Inbox } from "lucide-react";
import API from "../services/api";

export default function Notice() {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedIndex, setSelectedIndex] = useState(null);

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        try {
            const res = await API.get("/posts/notices");
            setNotices(res.data);
        } catch (err) {
            console.error("Error fetching notices:", err);
        } finally {
            setLoading(false);
        }
    };

    const currentNotice =
        selectedIndex !== null ? notices[selectedIndex] : null;

    const nextNotice = () => {
        setSelectedIndex((prev) => (prev + 1) % notices.length);
    };

    const prevNotice = () => {
        setSelectedIndex((prev) => (prev - 1 + notices.length) % notices.length);
    };

    return (
        <div className="min-h-screen bg-[#FDFDFF] pt-28 pb-20">
            <div className="max-w-7xl mx-auto px-6">

                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <span className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-[10px] font-black uppercase tracking-[0.2em] bg-emerald-50 text-emerald-600 rounded-lg">
                            <Bell size={12} /> Official Bulletin
                        </span>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 italic">
                            Latest <span className="text-emerald-600">Notices</span>
                        </h1>
                    </div>
                </div>

                {/* CONTENT */}
                {loading ? (
                    <p className="text-center">Loading...</p>
                ) : notices.length === 0 ? (
                    <div className="text-center py-32">
                        <Inbox className="mx-auto text-gray-300 mb-4" size={48} />
                        <p className="text-gray-500 font-bold">No notices found</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {notices.map((notice, index) => (
                            <NoticeCard
                                key={notice._id}
                                notice={notice}
                                onReadMore={() => setSelectedIndex(index)}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* MODAL */}
            <AnimatePresence>
                {currentNotice && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-4"
                    >
                        {/* CLOSE */}
                        <button
                            onClick={() => setSelectedIndex(null)}
                            className="absolute top-5 right-5 text-white z-[1000]"
                        >
                            <X size={24} />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white max-w-2xl w-full rounded-3xl p-6 md:p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
                        >
                            <h2 className="text-2xl font-bold mb-3">
                                {currentNotice.title}
                            </h2>

                            <p className="text-gray-400 text-sm mb-4 flex items-center gap-2">
                                <Calendar size={14} />
                                {new Date(currentNotice.createdAt).toDateString()}
                            </p>

                            <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                                {currentNotice.content}
                            </p>

                            {/* NAVIGATION */}
                            <div className="flex justify-between mt-8">
                                <button
                                    onClick={prevNotice}
                                    className="text-sm text-emerald-600"
                                >
                                    ⬅ Previous
                                </button>
                                <button
                                    onClick={nextNotice}
                                    className="text-sm text-emerald-600"
                                >
                                    Next ➡
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* CARD */

function NoticeCard({ notice, onReadMore }) {
    return (
        <div className="bg-white rounded-3xl p-6 shadow hover:shadow-xl transition flex flex-col">

            <h3 className="font-bold text-lg mb-3 line-clamp-2 text-black">
                {notice.title}
            </h3>

            <p className="text-gray-500 text-sm line-clamp-3 mb-6">
                {notice.content}
            </p>

            <button
                onClick={onReadMore}
                className="mt-auto text-emerald-600 text-sm flex items-center gap-1"
            >
                Read Full Notice <ChevronRight size={14} />
            </button>
        </div>
    );
}