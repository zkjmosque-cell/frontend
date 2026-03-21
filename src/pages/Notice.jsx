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
        <div className="min-h-screen bg-[#FDFDFF] pt-12 md:pt-16 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* HEADER */}
                <div className="flex flex-col items-center text-center mb-6">

                    <div className="max-w-2xl mx-auto">


                        <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 italic leading-tight mb-2 text-center">
                            Latest <span className="text-emerald-600">Notices</span>
                        </h1>
                    </div>
                </div>

                {/* CONTENT */}
                {loading ? (
                    <p className="text-center">Loading...</p>
                ) : notices.length === 0 ? (
                    <div className="text-center py-32">
                        <Inbox className="mx-auto text-gray-300 mb-4" size={48}/>
                        <p className="text-gray-500 font-bold">No notices found</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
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
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        exit={{opacity: 0}}
                        className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-4"
                    >
                        {/* CLOSE */}
                        <button
                            onClick={() => setSelectedIndex(null)}
                            className="absolute top-5 right-5 text-white z-[1000]"
                        >
                            <X size={24}/>
                        </button>

                        <motion.div
                            initial={{scale: 0.9, opacity: 0}}
                            animate={{scale: 1, opacity: 1}}
                            exit={{scale: 0.9, opacity: 0}}
                            className="bg-white max-w-2xl w-full rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
                        >
                            <h2 className="text-2xl font-bold text-black mb-3">
                                {currentNotice.title}
                            </h2>

                            <p className="text-gray-400 text-sm mb-4 flex items-center gap-2">
                                <Calendar size={14}/>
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

function NoticeCard({notice, onReadMore}) {
    return (
        <div className="bg-gradient-to-br from-emerald-100 via-white to-emerald-200
                border border-emerald-300
                rounded-2xl p-4 md:p-5
                shadow-sm hover:shadow-xl hover:-translate-y-1
                transition-all duration-300
                flex flex-col">

            {/* Title */}
            <h3 className="font-bold text-base md:text-lg mb-2 text-gray-900">
                {notice.title}
            </h3>

            {/* Date */}
            <p className="text-xs text-emerald-700 mb-2">
                {new Date(notice.createdAt).toDateString()}
            </p>

            {/* Content */}
            <p className="text-gray-800 text-sm mb-4 leading-relaxed line-clamp-3">
                {notice.content}
            </p>

            {/* Button */}
            <button
                onClick={onReadMore}
                className="mt-auto text-emerald-700 font-semibold text-sm flex items-center gap-1 hover:underline"
            >
                Read Full Notice <ChevronRight size={14}/>
            </button>
        </div>

    );
}