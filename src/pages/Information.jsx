import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import API from "../services/api";
import {
    Calendar,
    ChevronRight,
    ChevronLeft,
    X,
    Maximize2,
    Layers,
} from "lucide-react";

// --- NEW LOADER COMPONENT ---
function Loader() {
    return (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="flex space-x-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce"></div>
            </div>
            <p className="text-emerald-600 font-medium animate-pulse">
                Loading Events...
            </p>
        </div>
    );
}

export default function Information() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [currentImgIndex, setCurrentImgIndex] = useState(0);

    useEffect(() => {
        API.get("/posts/posts")
            .then(res => {
                setPosts(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const nextPost = () => {
        setSelectedIndex((prev) => (prev + 1) % posts.length);
        setCurrentImgIndex(0);
    };

    const prevPost = () => {
        setSelectedIndex((prev) => (prev - 1 + posts.length) % posts.length);
        setCurrentImgIndex(0);
    };

    const currentPost = selectedIndex !== null ? posts[selectedIndex] : null;

    const getImages = (post) => {
        if (!post) return [];
        if (Array.isArray(post.images) && post.images.length > 0) {
            return post.images.filter(Boolean);
        }
        if (post.image) return [post.image];
        return [];
    };

    const postImages = getImages(currentPost);

    return (
        <div className="min-h-screen bg-[#FCFDFD] pt-24 sm:pt-28 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">

                <div className="text-center mb-10 sm:mb-16">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 italic">
                        Masjid <span className="text-emerald-600">Events</span>
                    </h1>
                </div>

                {/* REPLACED PLAIN TEXT WITH LOADER COMPONENT */}
                {loading ? (
                    <Loader />
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
                        {posts.map((post, index) => (
                            <AnnouncementCard
                                key={post._id}
                                post={post}
                                onReadMore={() => {
                                    setSelectedIndex(index);
                                    setCurrentImgIndex(0);
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* MODAL */}
            <AnimatePresence>
                {currentPost && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
                    >
                        <button
                            onClick={() => setSelectedIndex(null)}
                            className="absolute top-4 right-4 z-[120] p-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition"
                        >
                            <X size={20} />
                        </button>

                        <div className="bg-white w-full max-w-6xl h-full sm:h-[85vh] rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col lg:flex-row">

                            {/* IMAGE */}
                            <div className="w-full lg:w-3/5 bg-black flex items-center justify-center relative h-64 sm:h-80 lg:h-full">

                                {postImages.length > 0 ? (
                                    <img
                                        src={postImages[currentImgIndex]}
                                        className="w-full h-full object-contain"
                                        alt="Post content"
                                    />
                                ) : (
                                    <p className="text-white opacity-50">No Image</p>
                                )}

                                {postImages.length > 1 && (
                                    <>
                                        <button
                                            onClick={() =>
                                                setCurrentImgIndex((prev) =>
                                                    (prev - 1 + postImages.length) % postImages.length
                                                )
                                            }
                                            className="absolute left-2 sm:left-4 bg-black/50 text-white p-2 rounded-full hover:bg-emerald-600 transition"
                                        >
                                            <ChevronLeft size={22} />
                                        </button>

                                        <button
                                            onClick={() =>
                                                setCurrentImgIndex((prev) =>
                                                    (prev + 1) % postImages.length
                                                )
                                            }
                                            className="absolute right-2 sm:right-4 bg-black/50 text-white p-2 rounded-full hover:bg-emerald-600 transition"
                                        >
                                            <ChevronRight size={22} />
                                        </button>
                                    </>
                                )}
                            </div>

                            {/* TEXT */}
                            <div className="w-full lg:w-2/5 p-5 sm:p-8 overflow-y-auto">
                                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 text-black">
                                    {currentPost.title}
                                </h2>

                                <p className="text-gray-400 text-xs sm:text-sm mb-4 flex items-center gap-2">
                                    <Calendar size={14}/>
                                    {new Date(currentPost.createdAt).toDateString()}
                                </p>

                                <p className="text-gray-700 text-sm sm:text-base whitespace-pre-line">
                                    {currentPost.content}
                                </p>

                                <div className="flex gap-3 mt-6 sm:mt-10">
                                    <button onClick={prevPost} className="p-2 border border-gray-200 rounded-lg hover:bg-emerald-50 transition">
                                        <ChevronLeft/>
                                    </button>
                                    <button onClick={nextPost} className="p-2 border border-gray-200 rounded-lg hover:bg-emerald-50 transition">
                                        <ChevronRight/>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* ================= CARD ================= */

function AnnouncementCard({ post, onReadMore }) {
    const images =
        (Array.isArray(post.images) && post.images.length > 0
            ? post.images
            : post.image
                ? [post.image]
                : []);

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [images]);

    return (
        <div className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow hover:shadow-xl transition-all duration-300 border border-gray-100">

            {/* IMAGE SLIDER */}
            <div className="h-48 sm:h-56 lg:h-60 bg-gray-100 relative overflow-hidden">

                {images.length > 0 ? (
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={currentIndex}
                            src={images[currentIndex]}
                            className="absolute w-full h-full object-cover"
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -100, opacity: 0 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                        />
                    </AnimatePresence>
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        No Image
                    </div>
                )}

                {images.length > 1 && (
                    <div className="absolute top-2 right-2 bg-emerald-600/90 text-white px-2 py-1 rounded-md text-xs flex gap-1 font-bold">
                        <Layers size={12} /> {images.length}
                    </div>
                )}

                <button
                    onClick={onReadMore}
                    className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/30 transition group"
                >
                    <Maximize2 className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
            </div>

            {/* TEXT */}
            <div className="p-4 sm:p-6">
                <h3 className="font-bold text-base sm:text-lg mb-2 sm:mb-3 line-clamp-2 text-black">
                    {post.title}
                </h3>

                {/* UPDATED TO EMERALD */}
                <button
                    onClick={onReadMore}
                    className="text-emerald-600 font-semibold text-sm flex items-center gap-1 hover:text-emerald-700 transition"
                >
                    View More <ChevronRight size={14}/>
                </button>
            </div>
        </div>
    );
}