import { Link } from "react-router-dom";
import NotificationPopup from "/src/components/NotificationPopup.jsx";
import {
    HeartHandshake,
    ShieldCheck,
    History,
    ArrowRight,
    MapPin,
    Star
} from "lucide-react";
import mosqueImg from "../../public/mosque-bg.jpg";

export default function Home() {
    return (
        <div className="min-h-screen w-full bg-[#FCFDFD] font-sans selection:bg-emerald-100">



            {/* --- PREMIUM HERO SECTION --- */}
            <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden pt-24">
                <div className="absolute inset-0">
                    <img
                        src={mosqueImg}
                        alt="Zaviyathul Khairiya Jumua'h Masjid"
                        className="w-full h-full object-cover scale-105"
                    />
                    {/* Professional Overlay Gradients */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/90 via-black/40 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FCFDFD]"></div>
                </div>

                {/* Content Layer */}
                <div className="relative z-10 px-4 sm: px-4 sm:px-6 lg:px-8 lg:px-8 max-w-5xl">
                    <div
                        className="inline-flex items-center gap-3 px-5 py-2 mb-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-emerald-300">

                        <span className="text-sm md:text-base font-semibold tracking-wide">
        بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
    </span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
                        Zaviyathul Khairiya <br/>
                        <span className="text-emerald-400">Jumua'h Masjid</span>
                    </h1>

                    <div className="flex items-center justify-center gap-2 text-emerald-50/80 mb-8 font-medium">
                        <MapPin size={18} className="text-emerald-400"/>
                        <span className="tracking-wide">22, Zaviya Lane, Mattakkuliya, Colombo 15</span>
                    </div>

                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-emerald-50/70 leading-relaxed mb-10">
                        Supporting our House of Allah is now more convenient.
                        Manage your family’s monthly contributions securely and
                        help maintain our sacred community services.
                    </p>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto">
                        <Link
                            to="/payment"
                            className="group bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-5 rounded-2xl font-bold transition-all shadow-2xl shadow-emerald-900/40 flex items-center gap-2"
                        >
                            Contribute Now <ArrowRight size={20}
                                                       className="group-hover:translate-x-1 transition-transform"/>
                        </Link>
                        <a
                            href="#about"
                            className="px-10 py-5 text-white font-bold hover:text-emerald-400 transition-colors"
                        >
                            Learn More
                        </a>
                    </div>
                </div>
            </section>

            {/* --- ABOUT SECTION --- */}
            <section id="about" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                    <div>
                        <span className="text-emerald-600 font-black uppercase tracking-widest text-xs mb-4 block">Our Mission</span>
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                            Serving the Ummah <br />With Excellence
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-6">
                            Zaviyathul Khairiya Jumua'h Masjid stands as a pillar of spiritual guidance and community support in Mattakkuliya, Colombo 15. We are dedicated to providing a sanctuary for prayer, Islamic education for our children, and assistance to those in need.
                        </p>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            Through this digital platform, we aim to bring transparency and ease to our administrative processes, ensuring every family can fulfill their contributions effortlessly.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="aspect-[4/5] sm:aspect-square rounded-[3rem] bg-emerald-100 overflow-hidden shadow-2xl">
                            <img src={mosqueImg} className="w-full h-full object-cover" alt="Zaviyathul Khairiya Jumua'h Masjid" />
                        </div>
                        {/* Decorative Badge */}
                        <div className="absolute -bottom-6 -left-6 bg-emerald-900 text-white p-8 rounded-3xl shadow-xl">
                            <p className="text-3xl font-black mb-1">2026</p>
                            <p className="text-[10px] uppercase font-bold tracking-widest opacity-60">Digital Era</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- FEATURES SECTION --- */}
            <section className="py-16 sm:py-20 lg:py-24 bg-slate-50 border-y border-slate-100 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Portal Benefits</h2>
                        <p className="text-slate-500 max-w-xl mx-auto italic font-medium text-lg">
                            "The most beloved of deeds to Allah are those that are most consistent."
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        <FeatureCard
                            icon={<HeartHandshake className="text-emerald-600" size={32} />}
                            title="Easy Contributions"
                            desc="Seamlessly pay monthly fees using Visa, MasterCard, or Internet Banking via PayHere."
                        />
                        <FeatureCard
                            icon={<History className="text-emerald-600" size={32} />}
                            title="Transparent History"
                            desc="Access your personal payment dashboard to view paid and unpaid months in real-time."
                        />
                        <FeatureCard
                            icon={<ShieldCheck className="text-emerald-600" size={32} />}
                            title="Safe & Secure"
                            desc="Your data and transactions are protected with industry-standard SSL encryption."
                        />
                    </div>
                </div>
            </section>

            {/* --- CALL TO ACTION --- */}
            <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto bg-emerald-950 rounded-[3.5rem] p-8 sm:p-12 md:p-20 lg:p-24 text-center relative overflow-hidden shadow-2xl">
                    {/* Background Pattern Effect */}
                    <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/islamic-art.png')]"></div>

                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8">
                            Join Our Digital Community
                        </h2>
                        <p className="text-emerald-100/70 text-lg mb-12 max-w-2xl mx-auto">
                            Ensure your family's records are up to date and continue supporting the noble work of Zaviyathul Khairiya Jumua'h Masjid.
                        </p>
                        <Link
                            to="/payment"
                            className="inline-block bg-white text-emerald-950 px-12 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-emerald-50 transition-all hover:scale-105"
                        >
                            Fulfill Contribution
                        </Link>
                    </div>
                </div>
            </section>


        </div>
    );
}

// Helper Card Component
function FeatureCard({ icon, title, desc }) {
    return (
        <div className="p-10 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
                {icon}
            </div>
            <h3 className="font-extrabold text-slate-900 text-xl mb-4 italic tracking-tight underline decoration-emerald-100 underline-offset-4 decoration-4">
                {title}
            </h3>
            <p className="text-slate-500 leading-relaxed font-medium">
                {desc}
            </p>
        </div>
    );
}