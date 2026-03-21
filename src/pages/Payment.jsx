import API from "../services/api";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    CreditCard, User, ShieldCheck, CircleDollarSign,
    Globe, Search, ChevronRight, Lock
} from "lucide-react";
import FamilyLookup from "../components/FamilyLookup";
import PublicMonthGrid from "../components/PublicMonthGrid";
import mosqueImg from "../../public/mosque-bg.jpg";

export default function Payment() {
    const [familyId, setFamilyId] = useState(null);
    const [summary, setSummary] = useState(null); // Stores the dynamic API data
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const lookupRef = useRef(null);

    const scrollToLookup = () => {
        lookupRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const maskName = (name) => {
        if (!name) return "";

        return name
            .split(" ")
            .map(word => {
                // keep initials like H.Y.
                if (word.includes(".")) return word;

                if (word.length <= 4) return word;

                const start = word.slice(0, 2);
                const end = word.slice(-2);

                return start + "***" + end;
            })
            .join(" ");
    };

    return (
        <div className="w-full bg-[#f8fafc] min-h-screen pb-20 font-sans">

            {/* --- HERO SECTION --- */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden pt-20">
                <div className="absolute inset-0">
                    <img src={mosqueImg} className="w-full h-full object-cover" alt="Mosque"/>
                    <div
                        className="absolute inset-0 bg-gradient-to-tr from-emerald-950/95 via-emerald-900/80 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#f8fafc]"></div>
                </div>

                <div className="relative z-10 px-6 max-w-5xl text-center text-white">
                    <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}}>
                        <span
                            className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-[10px] font-black uppercase tracking-[0.3em] bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-emerald-300">
                           <Globe size={12}/> Mosque Payment Portal
                        </span>
                        <h1 className="text-4xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
                            Manage your <span className="text-emerald-400">Monthly Contributions</span>
                        </h1>
                        <button onClick={scrollToLookup}
                                className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-2xl flex items-center gap-2 mx-auto active:scale-95">
                            Pay Now <ChevronRight size={20}/>
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* --- PAYMENT INFO SECTION --- */}
            <div className="max-w-4xl mx-auto px-6 mt-10 md:mt-14 text-center">

                <p className="text-emerald-700 text-xs font-black uppercase tracking-[0.3em] mb-3">
                    Simple & Secure Payments
                </p>

                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                    Pay your mosque contributions easily and stay up to date
                </h2>

                <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                    Search your family account, view your monthly payment status, and complete your contributions
                    securely.
                    Our system ensures transparency, accuracy, and convenience for every member of the community.
                </p>

            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-6 mt-6 mb-10 md:mb-14 text-sm text-slate-600">

                <div className="flex items-center gap-2 justify-center">
                    <ShieldCheck size={16} className="text-emerald-600"/>
                    Secure Payments
                </div>

                <div className="flex items-center gap-2 justify-center">
                    <CircleDollarSign size={16} className="text-emerald-600"/>
                    Easy Tracking
                </div>

                <div className="flex items-center gap-2 justify-center">
                    <Lock size={16} className="text-emerald-600"/>
                    Protected Data
                </div>

            </div>

            {/* --- SEARCH & INTERFACE --- */}
            <div ref={lookupRef} className="max-w-7xl mx-auto -mt-0 px-6 relative z-20">
                <div
                    className="bg-white p-6 rounded-[2.5rem] shadow-2xl border border-slate-200/60 max-w-2xl mx-auto mb-16">
                    <FamilyLookup
                        onSelect={(nic) => {
                            console.log("NIC RECEIVED:", nic);

                            setError("");
                            setSummary(null);

                            // ✅ JUST SET NIC — let PublicMonthGrid handle API
                            setFamilyId(nic);
                        }}
                    />
                </div>

                {error && (
                    <p className="text-center text-red-500 mt-4 font-semibold">
                         {error}
                    </p>
                )}
                <AnimatePresence mode="wait">
                    {familyId && !error ? (
                        <motion.div key={familyId} initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}}
                                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">

                            {/* --- LEFT SIDEBAR CARD (DYNAMIC) --- */}
                            <div className="lg:col-span-4">
                                <div
                                    className="bg-[#064e3b] rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-8 lg:p-10 text-white shadow-2xl lg:sticky lg:top-10 border border-white/5">
                                    <div className="mb-10">
                                        <div
                                            className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 mb-6">
                                            <User size={28}/>
                                        </div>
                                        <p className="text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-1">Account
                                            Holder</p>
                                        <h2 className="text-2xl font-bold tracking-tight">
                                            {summary
                                                ? `${summary.headTitle ? summary.headTitle + " " : ""}${maskName(summary.headName)}`
                                                : "Loading Member..."}
                                        </h2>
                                    </div>

                                    <div className="space-y-8">
                                        <DetailRow icon={<CreditCard size={20}/>} label="NIC NUMBER" value={familyId}/>
                                        <DetailRow
                                            icon={<CircleDollarSign size={20}/>}
                                            label="Monthly Fee"
                                            value={summary?.monthlyAmount ? `Rs. ${summary.monthlyAmount}` : "Calculating..."}
                                        />
                                        <DetailRow icon={<ShieldCheck size={20}/>} label="Status"
                                                   value="Verified Member"/>

                                    </div>
                                </div>
                            </div>

                            {/* --- RIGHT SIDE GRID --- */}
                            <div className="lg:col-span-8">
                                <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border border-slate-100">
                                    <div
                                        className="mb-6 p-4 rounded-xl bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm">
                                        <p className="font-semibold mb-1">
                                            ⚠️ Notice
                                        </p>
                                        <p>
                                            Website is still under maintenance. Payments are currently being updated.
                                            Please ignore any errors. Total arrears shown may not be final.
                                        </p>
                                    </div>
                                    <PublicMonthGrid
                                        familyId={familyId}
                                        onSummaryLoaded={(data) => {
                                            if (!data || Object.keys(data).length === 0) {
                                                setError("User Not Found");
                                                setSummary(null);
                                                // ❌ REMOVE setFamilyId(null)
                                            } else {
                                                setSummary(data);
                                                setError("");
                                            }
                                        }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ) : !error ? (
                        // ✅ DEFAULT MESSAGE
                        <div className="text-center py-24 bg-white/50 border-2 border-dashed border-slate-200 rounded-[3rem]">
                            <p className="text-slate-400 font-bold">
                                Search and select your family to proceed.
                            </p>
                        </div>
                    ) : null}
                </AnimatePresence>
            </div>
        </div>
    );
}

function DetailRow({icon, label, value}) {
    return (
        <div className="flex gap-4">
        <div className="text-emerald-500 shrink-0 mt-1">{icon}</div>
            <div>
                <p className="text-[10px] uppercase text-emerald-500 font-black mb-0.5 tracking-wider">{label}</p>
                <p className="text-base font-bold text-emerald-50">{value}</p>
            </div>
        </div>
    );
}