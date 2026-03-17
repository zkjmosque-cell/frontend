import { useState } from "react";
import { motion } from "framer-motion";
import {
    Send,
    Phone,
    Mail,
    MapPin,
    Clock,
    MessageSquare,
    CheckCircle2
} from "lucide-react";
import API from "../services/api";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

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
        <div className="min-h-screen bg-[#FCFDFD] pt-32 pb-20 selection:bg-emerald-100">
            <div className="max-w-7xl mx-auto px-6">

                {/* --- HEADER --- */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="text-emerald-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Get In Touch</span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight italic">
                            Contact the <span className="text-emerald-600">Masjid</span>
                        </h1>
                        <p className="mt-6 text-slate-500 max-w-xl mx-auto text-lg">
                            Have questions regarding contributions, mosque services, or events?
                            Reach out to the management committee.
                        </p>
                    </motion.div>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    {/* --- CONTACT INFO CARDS --- */}
                    <div className="lg:col-span-5 space-y-6">
                        <div
                            className="bg-emerald-950 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
                            <div
                                className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/islamic-art.png')]"></div>

                            <h3 className="text-2xl font-bold mb-8 relative z-10">Masjid Information</h3>

                            <div className="space-y-8 relative z-10">
                                <InfoItem
                                    icon={<MapPin size={20}/>}
                                    label="Location"
                                    value="Koledanda, Weligama, Sri Lanka"
                                />
                                <InfoItem
                                    icon={<Phone size={20}/>}
                                    label="Call Us"
                                    value="+94 41 123 4567"
                                />
                                <InfoItem
                                    icon={<Mail size={20}/>}
                                    label="Email"
                                    value="mjm.koledanda@gmail.com"
                                />
                                <InfoItem
                                    icon={<Clock size={20}/>}
                                    label="Office Hours"
                                    value="Mon — Sat: 9:00 AM - 5:00 PM"
                                />
                            </div>
                        </div>

                        {/* MAP PLACEHOLDER */}
                        <div
                            className="h-64 sm:h-72 md:h-80 rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-sm">

                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3968.017457873485!2d80.43568897427869!3d5.992331893992716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae16ab0d4e45b05%3A0x865c464d133684ae!2zS29sZWRhbmRhIE11aGl5YWRkZWVuIEp1bW1hIE1hc2ppZCDZhdiz2KzYrw!5e0!3m2!1sen!2slk!4v1773755277922!5m2!1sen!2slk"
                                className="w-full h-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                                title="Muhiyaddeen Jummah Masjid Location"
                            ></iframe>

                        </div>
                    </div>

                    {/* --- CONTACT FORM --- */}
                    <div className="lg:col-span-7">
                        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border border-slate-100">
                            <div className="flex items-center gap-3 mb-10">
                                <div
                                    className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                                    <MessageSquare size={24}/>
                                </div>
                                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Send a Message</h2>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid md:grid-cols-2 gap-5">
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
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Message</label>
                                    <textarea
                                        required
                                        rows="5"
                                        placeholder="Write your message here..."
                                        className="w-full bg-slate-50 border-none ring-1 ring-slate-200 rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none text-slate-700"
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        value={form.message}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-xl ${
                                        sent
                                            ? "bg-emerald-500 text-white"
                                            : "bg-emerald-600 hover:bg-emerald-500 text-white hover:shadow-emerald-200 shadow-emerald-900/10"
                                    }`}
                                >
                                    {loading ? "Sending..." : sent ? <><CheckCircle2 size={20}/> Message Sent</> : <><Send size={18}/> Submit Request</>}
                                </button>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

// Internal Helper Components
function InfoItem({ icon, label, value }) {
    return (
        <div className="flex gap-5 items-start">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-emerald-400 shrink-0">
                {icon}
            </div>
            <div>
                <p className="text-[10px] uppercase text-emerald-500 font-black tracking-widest mb-1">{label}</p>
                <p className="text-base font-medium text-emerald-50">{value}</p>
            </div>
        </div>
    );
}

function FormInput({ label, placeholder, type = "text", value, onChange }) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{label}</label>
            <input
                required
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-slate-50 border-none ring-1 ring-slate-200 rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none text-slate-700"
            />
        </div>
    );
}