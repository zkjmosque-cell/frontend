import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Calendar, ChevronRight, ChevronLeft,
    X, Maximize2, Layers
} from "lucide-react";

const BASE_URL = "https://mjm-backend-buvj.onrender.com";

export default function Information() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [currentImgIndex, setCurrentImgIndex] = useState(0);

    useEffect(() => {
        fetch(`${BASE_URL}/api/posts/public`)
            .then(res => res.json())
            .then(data => {
                console.log("POSTS:", data);
                setPosts(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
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

    // ✅ SAFE IMAGE HANDLER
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
        <div className="min-h-screen bg-[#FCFDFD] pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">
                    <h1 className="text-5xl font-extrabold text-slate-900 italic">
                        Masjid <span className="text-emerald-600">Announcements</span>
                    </h1>
                </div>

                {loading ? (
                    <p className="text-center text-gray-500">Loading...</p>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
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

            {/* ================= MODAL ================= */}
            <AnimatePresence>
                {currentPost && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
                    >
                        {/* CLOSE */}
                        <button
                            onClick={() => setSelectedIndex(null)}
                            className="absolute top-6 right-6 z-[120] p-3 bg-white/10 text-white rounded-full"
                        >
                            <X size={22} />
                        </button>

                        <div className="bg-white w-full max-w-6xl h-[85vh] rounded-3xl overflow-hidden flex">

                            {/* LEFT - IMAGE */}
                            <div className="w-3/5 bg-black flex items-center justify-center relative">

                                {postImages.length > 0 ? (
                                    <>
                                        <img
                                            src={`${BASE_URL}${postImages[currentImgIndex]}`}
                                            className="w-full h-full object-contain"
                                            onError={(e) => {
                                                console.log("Image failed:", e.target.src);
                                                e.target.style.display = "none";
                                            }}
                                        />

                                        {/* IMAGE NAV */}
                                        {postImages.length > 1 && (
                                            <>
                                                <button
                                                    onClick={() =>
                                                        setCurrentImgIndex((prev) =>
                                                            (prev - 1 + postImages.length) % postImages.length
                                                        )
                                                    }
                                                    className="absolute left-4 bg-black/50 text-white p-2 rounded-full"
                                                >
                                                    <ChevronLeft size={26} />
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        setCurrentImgIndex((prev) =>
                                                            (prev + 1) % postImages.length
                                                        )
                                                    }
                                                    className="absolute right-4 bg-black/50 text-white p-2 rounded-full"
                                                >
                                                    <ChevronRight size={26} />
                                                </button>
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <p className="text-white opacity-50">No Image</p>
                                )}
                            </div>

                            {/* RIGHT - TEXT */}
                            <div className="w-2/5 p-10 overflow-y-auto">

                                <h2 className="text-3xl font-bold mb-4">
                                    {currentPost.title}
                                </h2>

                                <p className="text-gray-400 text-sm mb-6 flex items-center gap-2">
                                    <Calendar size={14} />
                                    {new Date(currentPost.createdAt).toDateString()}
                                </p>

                                <p className="text-gray-700 whitespace-pre-line">
                                    {currentPost.content}
                                </p>

                                {/* POST NAV */}
                                <div className="flex gap-3 mt-10">
                                    <button onClick={prevPost} className="btn">
                                        <ChevronLeft />
                                    </button>
                                    <button onClick={nextPost} className="btn">
                                        <ChevronRight />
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

function AnnouncementCard({ post, onReadMore }) {
    const BASE_URL = "https://mjm-backend-buvj.onrender.com";

    const displayImg =
        (Array.isArray(post.images) && post.images[0]) || post.image;

    return (
        <div className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl transition">

            <div className="h-60 bg-gray-100 relative">

                {displayImg ? (
                    <img
                        src={`${BASE_URL}${displayImg}`}
                        className="w-full h-full object-cover"
                        onError={(e) => (e.target.style.display = "none")}
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        No Image
                    </div>
                )}

                {post.images?.length > 1 && (
                    <div className="absolute top-3 right-3 bg-black/60 text-white px-2 py-1 rounded text-xs flex gap-1">
                        <Layers size={12} /> {post.images.length}
                    </div>
                )}

                <button
                    onClick={onReadMore}
                    className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/40 transition"
                >
                    <Maximize2 className="text-white opacity-0 hover:opacity-100" />
                </button>
            </div>

            <div className="p-6">
                <h3 className="font-bold text-lg mb-3">{post.title}</h3>

                <button
                    onClick={onReadMore}
                    className="text-green-600 text-sm flex items-center gap-1"
                >
                    View More <ChevronRight size={14} />
                </button>
            </div>
        </div>
    );
}