import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    Bell,
    ChevronRight,
    Layers,
    FileText,
    Inbox
} from "lucide-react";
import API from "../services/api";

const BASE_URL = "http://localhost:5000";

export default function Notice() {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);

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

    return (
        <div className="min-h-screen bg-[#FDFDFF] pt-28 pb-20 selection:bg-emerald-100">
            <div className="max-w-7xl mx-auto px-6">

                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <span className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-[10px] font-black uppercase tracking-[0.2em] bg-emerald-50 text-emerald-600 rounded-lg">
                            <Bell size={12} strokeWidth={3} /> Official Bulletin
                        </span>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter italic">
                            Latest <span className="text-emerald-600">Notices</span>
                        </h1>
                    </div>
                    <p className="text-slate-400 text-sm font-medium max-w-xs md:text-right italic">
                        Important community updates and official masjid documentation.
                    </p>
                </div>

                {/* CONTENT */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent animate-spin rounded-full" />
                    </div>
                ) : notices.length === 0 ? (
                    <div className="text-center py-32 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                        <Inbox className="mx-auto text-slate-300 mb-4" size={48} strokeWidth={1} />
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">
                            No active notices found
                        </p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                        {notices.map((notice, index) => (
                            <NoticeCard key={notice._id} notice={notice} index={index} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

function NoticeCard({ notice, index }) {
    const [expanded, setExpanded] = useState(false);

    const firstImage =
        notice.images?.length > 0 ? `${BASE_URL}${notice.images[0]}` : null;

    const date = new Date(notice.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`group relative bg-white border rounded-[2.5rem] p-2 transition-all duration-500 flex flex-col h-full
                ${expanded ? "shadow-2xl shadow-emerald-900/20 border-emerald-200" : "border-slate-100 hover:shadow-2xl hover:shadow-emerald-900/10"}
            `}
        >
            {/* IMAGE */}
            <div className="relative h-48 w-full overflow-hidden rounded-[2rem] bg-slate-50 flex items-center justify-center">
                {firstImage ? (
                    <img
                        src={firstImage}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        alt=""
                    />
                ) : (
                    <div className="text-emerald-100 group-hover:text-emerald-200">
                        <FileText size={80} strokeWidth={1} />
                    </div>
                )}

                {notice.images?.length > 1 && (
                    <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white px-3 py-1.5 rounded-2xl flex items-center gap-2 text-[10px] font-bold">
                        <Layers size={14} /> +{notice.images.length - 1}
                    </div>
                )}

                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black text-slate-800 uppercase tracking-widest">
                    {date}
                </div>
            </div>

            {/* CONTENT */}
            <div className="p-6 md:p-8 flex flex-col flex-grow">
                <h2 className="text-xl font-black text-slate-900 mb-4 leading-tight group-hover:text-emerald-600 line-clamp-2 italic">
                    {notice.title}
                </h2>

                <p
                    className={`text-slate-500 text-sm leading-relaxed mb-8 font-medium transition-all duration-300 ${
                        expanded ? "" : "line-clamp-3"
                    }`}
                >
                    {notice.content}
                </p>

                {/* BUTTON */}
                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-600 group/btn"
                    >
                        {expanded ? "Show Less" : "Read Full Notice"}
                        <ChevronRight
                            size={14}
                            className={`transition-transform ${
                                expanded ? "rotate-90" : ""
                            }`}
                        />
                    </button>

                    <div className="flex -space-x-2">
                        {notice.images?.slice(1, 4).map((img, i) => (
                            <div
                                key={i}
                                className="w-6 h-6 rounded-full border-2 border-white overflow-hidden"
                            >
                                <img
                                    src={`${BASE_URL}${img}`}
                                    className="w-full h-full object-cover"
                                    alt=""
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}s