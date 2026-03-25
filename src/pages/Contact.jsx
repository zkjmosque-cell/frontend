import { useState } from "react";
import { motion } from "framer-motion";
import {
    Send,
    Phone,
    Mail,
    MapPin,
    Clock,
    MessageSquare,
    CheckCircle2,
} from "lucide-react";
import API from "../services/api";

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const committeeMembers = [

        {
            name: "Ash Sheikh Mohamed (Fassy)",
            role: "Chief Imam",
            phone: "94769876543",
            email: "Chiefimam@mjmk.lk",
            image: "/avatars/rahman.jpg",
        },
        {
            name: "Mohamed Ameen",
            role: "President",
            phone: "94771234567",
            email: "ameen@mjmk.lk",
            image: "/avatars/ameen.jpg",
        },
        {
            name: "Mohamed Ameen",
            role: "Vice President",
            phone: "94771234567",
            email: "ameen@mjmk.lk",
            image: "/avatars/ameen.jpg",
        },
        {
            name: "Abdul Rahman",
            role: "Secretary",
            phone: "94769876543",
            email: "rahman@mjmk.lk",
            image: "/avatars/rahman.jpg",
        },
        {
            name: "Abdul Rahman",
            role: "Assistant Secretary",
            phone: "94769876543",
            email: "rahman@mjmk.lk",
            image: "/avatars/rahman.jpg",
        },
        {
            name: "Abdul Rahman",
            role: "Treasurer",
            phone: "94769876543",
            email: "rahman@mjmk.lk",
            image: "/avatars/rahman.jpg",
        },
        {
            name: "Abdul Rahman",
            role: "Assistant Treasurer",
            phone: "94769876543",
            email: "rahman@mjmk.lk",
            image: "/avatars/rahman.jpg",
        },
        {
            name: "Abdul Rahman",
            role: "Coordinator",
            phone: "94769876543",
            email: "rahman@mjmk.lk",
            image: "/avatars/rahman.jpg",
        },
        {
            name: "Abdul Rahman",
            role: "Committee Member",
            phone: "94769876543",
            email: "rahman@mjmk.lk",
            image: "/avatars/rahman.jpg",
        },
        {
            name: "Abdul Rahman",
            role: "Committee Member",
            phone: "94769876543",
            email: "rahman@mjmk.lk",
            image: "/avatars/rahman.jpg",
        },
        {
            name: "Abdul Rahman",
            role: "Committee Member",
            phone: "94769876543",
            email: "rahman@mjmk.lk",
            image: "/avatars/rahman.jpg",
        },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await API.post("/public/contact", form);
            setSent(true);
            setForm({ name: "", email: "", subject: "", message: "" });
            setTimeout(() => setSent(false), 5000);
        } catch (error) {
            console.error(error);
            alert("Failed to send message. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FCFDFD] pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 selection:bg-emerald-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* HEADER */}
                <div className="text-center mb-8 sm:mb-10 lg:mb-12">
                    <motion.div
                        initial={{opacity: 0, y: 20}}
                        animate={{opacity: 1, y: 0}}
                    >
            <span
                className="text-emerald-600 font-black uppercase tracking-[0.3em] text-[9px] sm:text-[10px] mb-3 sm:mb-4 block">
              Get In Touch
            </span>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight italic">
                            Contact the <span className="text-emerald-600">Masjid</span>
                        </h1>

                        <p className="mt-4 sm:mt-6 text-slate-500 max-w-xl mx-auto text-sm sm:text-base lg:text-lg px-2">
                            Have questions regarding contributions, mosque services, or
                            events? Reach out to the management committee.
                        </p>
                    </motion.div>
                </div>

{/*                <div*/}
{/*                    className="bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-xl border border-slate-100 mb-10 sm:mb-14 lg:mb-20">*/}
{/*                    <h3 className="text-xl sm:text-2xl font-black mb-8 text-slate-900 tracking-tight">*/}
{/*                        Executive Committee*/}
{/*                    </h3>*/}

{/*                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">*/}
{/*                        {committeeMembers.map((member, index) => (*/}
{/*                            <div*/}
{/*                                key={index}*/}
{/*                                className={`group relative rounded-2xl p-[1px] */}
{/*        bg-gradient-to-r from-emerald-200 via-transparent to-emerald-200 */}
{/*        hover:from-emerald-400 hover:to-emerald-400 transition-all duration-500*/}
{/*        */}
{/*        ${committeeMembers.length === 4 && index === 3*/}
{/*                                    ? "sm:col-span-2 lg:col-span-1 lg:col-start-2"*/}
{/*                                    : ""*/}
{/*                                }`}*/}
{/*                            >*/}
{/*                                /!* Inner Card *!/*/}

{/*                                <div className="relative rounded-2xl p-5 sm:p-6 h-full transition-all duration-300*/}
{/*group-hover:shadow-2xl group-hover:-translate-y-1*/}
{/*bg-gradient-to-br from-white via-emerald-50 to-emerald-100/40">*/}

{/*                                    /!* Glow Effect *!/*/}
{/*                                    <div*/}
{/*                                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-emerald-100/30 blur-xl"></div>*/}

{/*                                    /!* Content *!/*/}
{/*                                    <div className="relative z-10">*/}

{/*                                        /!* Avatar + Name *!/*/}
{/*                                        <div className="flex items-center gap-4 mb-4">*/}
{/*                                            <img*/}
{/*                                                src={member.image || "/default-avatar.png"}*/}
{/*                                                alt={member.name}*/}
{/*                                                className="w-14 h-14 rounded-full object-cover ring-2 ring-emerald-100 group-hover:ring-emerald-300 transition"*/}
{/*                                            />*/}

{/*                                            <div>*/}
{/*                                                <h4 className="text-base sm:text-lg font-bold text-slate-900">*/}
{/*                                                    {member.name}*/}
{/*                                                </h4>*/}
{/*                                                <p className="text-emerald-600 text-xs sm:text-sm font-semibold">*/}
{/*                                                    {member.role}*/}
{/*                                                </p>*/}
{/*                                            </div>*/}
{/*                                        </div>*/}

{/*                                        /!* Contact *!/*/}
{/*                                        <div className="space-y-1 text-xs sm:text-sm text-slate-600">*/}
{/*                                            <p>*/}
{/*                                                📞{" "}*/}
{/*                                                <a*/}
{/*                                                    href={`https://wa.me/${member.phone}`}*/}
{/*                                                    target="_blank"*/}
{/*                                                    rel="noopener noreferrer"*/}
{/*                                                    className="hover:text-emerald-600 font-medium break-all"*/}
{/*                                                >*/}
{/*                                                    {member.phone}*/}
{/*                                                </a>*/}
{/*                                            </p>*/}

{/*                                            <p className="break-all">*/}
{/*                                                ✉️{" "}*/}
{/*                                                <a*/}
{/*                                                    href={`mailto:${member.email}`}*/}
{/*                                                    className="hover:text-emerald-600 font-medium"*/}
{/*                                                >*/}
{/*                                                    {member.email}*/}
{/*                                                </a>*/}
{/*                                            </p>*/}
{/*                                        </div>*/}
{/*                                    </div>*/}
{/*                                </div>*/}
{/*                            </div>*/}
{/*                        ))}*/}
{/*                    </div>*/}
{/*                </div>*/}

                {/* MAIN GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
                    {/* CONTACT INFO */}
                    <div className="lg:col-span-5 space-y-6">
                        <div
                            className="bg-emerald-950 rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-8 lg:p-10 text-white shadow-2xl relative overflow-hidden">
                            <div
                                className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/islamic-art.png')]"/>

                            <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 relative z-10">
                                Masjid Information
                            </h3>

                            <div className="space-y-6 sm:space-y-8 relative z-10">
                                <InfoItem
                                    icon={<MapPin size={18}/>}
                                    label="Location"
                                    value="Koledanda, Weligama, Sri Lanka"
                                />
                                <InfoItem
                                    icon={<Phone size={18}/>}
                                    label="Call Us"
                                    value="+94 77 588 6565"
                                />
                                <InfoItem
                                    icon={<Mail size={18}/>}
                                    label="Email"
                                    value="info@mjmk.lk"
                                />
                                <InfoItem
                                    icon={<Clock size={18}/>}
                                    label="Office Hours"
                                    value="Open Daily: 9:00 AM – 5:00 PM"
                                />
                            </div>
                        </div>

                        {/* MAP */}
                        <div
                            className="h-56 sm:h-64 md:h-72 lg:h-80 rounded-2xl sm:rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-sm">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3968.017457873485!2d80.43568897427869!3d5.992331893992716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae16ab0d4e45b05%3A0x865c464d133684ae!2zS29sZWRhbmRhIE11aGl5YWRkZWVuIEp1bW1hIE1hc2ppZCDZhdiz2KzYrw!5e0!3m2!1sen!2slk!4v1773755277922!5m2!1sen!2slk"
                                className="w-full h-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                                title="Muhiyaddeen Jummah Masjid Location"
                            />
                        </div>
                    </div>

                    {/* FORM */}
                    <div className="lg:col-span-7">
                        <div
                            className="bg-white rounded-2xl sm:rounded-[3rem] p-5 sm:p-8 md:p-10 lg:p-12 shadow-xl border border-slate-100">
                            <div className="flex items-center gap-3 mb-6 sm:mb-8 lg:mb-10">
                                <div
                                    className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-50 rounded-xl sm:rounded-2xl flex items-center justify-center text-emerald-600">
                                    <MessageSquare size={20}/>
                                </div>
                                <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-800 tracking-tight">
                                    Send a Message
                                </h2>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                                    <FormInput
                                        label="Your Name"
                                        placeholder="Full Name"
                                        value={form.name}
                                        onChange={(v) => setForm({...form, name: v})}
                                    />

                                    <FormInput
                                        label="Email Address"
                                        placeholder="email@example.com"
                                        type="email"
                                        value={form.email}
                                        onChange={(v) => setForm({...form, email: v})}
                                    />
                                </div>

                                <FormInput
                                    label="Subject"
                                    placeholder="What is this regarding?"
                                    value={form.subject}
                                    onChange={(v) => setForm({...form, subject: v})}
                                />

                                <div className="space-y-2">
                                    <label
                                        className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                                        Message
                                    </label>

                                    <textarea
                                        required
                                        rows="5"
                                        placeholder="Write your message here..."
                                        className="w-full bg-slate-50 border-none ring-1 ring-slate-200 rounded-xl sm:rounded-2xl p-3 sm:p-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none text-slate-700 text-sm sm:text-base"
                                        onChange={(e) =>
                                            setForm({...form, message: e.target.value})
                                        }
                                        value={form.message}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`w-full py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm transition-all flex items-center justify-center gap-2 sm:gap-3 shadow-xl ${
                                        sent
                                            ? "bg-emerald-500 text-white"
                                            : "bg-emerald-600 hover:bg-emerald-500 text-white hover:shadow-emerald-200 shadow-emerald-900/10"
                                    }`}
                                >
                                    {loading
                                        ? "Sending..."
                                        : sent
                                            ? (
                                                <>
                                                    <CheckCircle2 size={18}/> Message Sent
                                                </>
                                            )
                                            : (
                                                <>
                                                    <Send size={16}/> Submit Request
                                                </>
                                            )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function InfoItem({icon, label, value}) {
    return (
        <div className="flex gap-3 sm:gap-5 items-start">
            <div
                className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center text-emerald-400 shrink-0">
                {icon}
            </div>
            <div>
                <p className="text-[9px] sm:text-[10px] uppercase text-emerald-500 font-black tracking-widest mb-1">
                    {label}
                </p>
                <p className="text-sm sm:text-base font-medium text-emerald-50">
                    {value}
                </p>
            </div>
        </div>
    );
}

function FormInput({label, placeholder, type = "text", value, onChange}) {
    return (
        <div className="space-y-2">
            <label className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                {label}
            </label>
            <input
                required
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-slate-50 border-none ring-1 ring-slate-200 rounded-xl sm:rounded-2xl p-3 sm:p-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none text-slate-700 text-sm sm:text-base"
            />
        </div>
    );
}