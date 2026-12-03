import { motion } from "framer-motion";
import {
    BookOpen,
    Heart,
    Users,
    Clock,
    ArrowRight,
    ShieldCheck,
    Quote
} from "lucide-react";
import mosqueImg from "../../public/mosque-bg.jpg";

export default function About() {
    return (
        <div className="min-h-screen bg-[#FCFDFD] pt-24 pb-20 selection:bg-emerald-100">

            {/* --- HEADER SECTION --- */}
            <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-emerald-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Heritage</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 italic underline decoration-emerald-100 underline-offset-8">
                        Zaviyathul Khairiya Jumua'h Masjid
                    </h1>
                    <p className="max-w-2xl mx-auto text-slate-500 text-lg md:text-xl leading-relaxed">
                        A sanctuary for spiritual growth, serving the Mattakkuliya, Colombo 15 community
                        for generations with faith, education, and compassion.
                    </p>
                </motion.div>
            </div>

            {/* --- STORY SECTION --- */}
            <section className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center mb-32">
                <div className="relative">
                    <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                        <img src={mosqueImg} alt="Masjid Heritage" className="w-full h-full object-cover" />
                    </div>
                    {/* Floating Info Box */}
                    <div className="absolute -right-8 bottom-12 bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100 max-w-xs hidden md:block">
                        <Quote size={32} className="text-emerald-100 mb-4" />
                        <p className="text-slate-700 font-medium italic">
                            "Whoever builds a mosque for Allah, Allah will build for him a house in Paradise."
                        </p>
                        <p className="text-emerald-600 font-bold text-xs mt-4 uppercase tracking-widest">— Sahih Muslim</p>
                    </div>
                </div>

                <div className="space-y-8">
                    <h2 className="text-3xl font-black text-slate-900 leading-tight">
                        A Pillar of Faith in <br />
                        <span className="text-emerald-600">Mattakkuliya, Colombo 15</span>
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-lg">
                        Zaviyathul Khairiya Jumua'h Masjid (Reg. No: R/700/C.58), located at 22 Zaviya Lane, has long stood as a beacon of light for the Mattakkuliya and Colombo 15 community. Beyond being a place for the five daily prayers and weekly Jumu'ah, our masjid serves as a central hub for Islamic identity, Bayan lectures, and unity.
                    </p>
                    <p className="text-slate-600 leading-relaxed text-lg font-medium italic border-l-4 border-emerald-500 pl-6">
                        We believe in fostering an environment where every individual, from children to the elderly, can reconnect with their Creator and find a supportive community.
                    </p>
                    <div className="grid grid-cols-2 gap-6 pt-4">
                        <div className="p-6 bg-slate-50 rounded-2xl">
                            <h4 className="font-black text-2xl text-emerald-900">5+</h4>
                            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Daily Prayers</p>
                        </div>
                        <div className="p-6 bg-slate-50 rounded-2xl">
                            <h4 className="font-black text-2xl text-emerald-900">100+</h4>
                            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Families Served</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- CORE SERVICES --- */}
            <section className="bg-emerald-950 py-24 px-6 overflow-hidden relative">
                {/* Decorative Pattern Overlay */}
                <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/islamic-art.png')]"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-4 italic tracking-tight">Community Services</h2>
                        <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <ServiceCard
                            icon={<Users />}
                            title="Spiritual Guidance"
                            desc="Hosting the 5 daily prayers and Jumu'ah services, fostering a deep spiritual connection for the Ummah."
                        />
                        <ServiceCard
                            icon={<BookOpen />}
                            title="Islamic Education"
                            desc="Dedicated Madrasah programs for children and adults to learn Quran, Hadith, and Islamic values."
                        />
                        <ServiceCard
                            icon={<Heart />}
                            title="Charity & Zakat"
                            desc="A transparent system to collect and distribute contributions to the needy families in our local area."
                        />
                    </div>
                </div>
            </section>

            {/* --- GOVERNANCE & TRANSPARENCY --- */}
            <section className="py-24 px-6 max-w-5xl mx-auto">
                <div className="bg-white border border-slate-100 rounded-[3rem] p-12 shadow-sm text-center">
                    <ShieldCheck size={48} className="text-emerald-600 mx-auto mb-6" />
                    <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight underline decoration-emerald-100 underline-offset-8">Accountability & Transparency</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
                        Our Mosque Committee is committed to ensuring every contribution is utilized
                        effectively for the maintenance of the masjid and the welfare of the community.
                        This digital portal is part of our initiative to provide donors with instant
                        receipts and history of their support.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-2 text-slate-400 font-bold uppercase tracking-widest text-xs">
                        <Clock size={16} /> Updated for the year 2026
                    </div>
                </div>
            </section>
        </div>
    );
}

function ServiceCard({ icon, title, desc }) {
    return (
        <div className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-all duration-300">
            <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-4 italic tracking-tight underline decoration-emerald-500/30 underline-offset-4">{title}</h3>
            <p className="text-emerald-50/60 leading-relaxed font-medium">
                {desc}
            </p>
        </div>
    );
}