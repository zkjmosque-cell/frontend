import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BackToTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            // Show button after scrolling 400px
            if (window.scrollY > 400) {
                setVisible(true);
            } else {
                setVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 z-[100] group flex items-center justify-center"
                    aria-label="Scroll to top"
                >
                    {/* Glassmorphism Background Layer */}
                    <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-md rounded-full border border-slate-900/5 transition-all group-hover:bg-emerald-600 group-hover:border-emerald-500" />

                    {/* Icon Layer */}
                    <div className="relative p-4 text-slate-700 group-hover:text-white transition-colors duration-300">
                        <ChevronUp size={20} strokeWidth={2.5} />
                    </div>

                    {/* Subtle Tooltip on Hover */}
                    <span className="absolute right-full mr-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Top
                    </span>
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default BackToTop;