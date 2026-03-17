import { Link } from "react-router-dom";
import { Linkedin, Heart } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-slate-100 pt-16 pb-8 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">

                    {/* --- BRANDING --- */}
                    <div className="max-w-sm">
                        <h2 className="text-xl font-black text-slate-900 tracking-tight italic mb-4">
                            Muhiyaddeen <span className="text-emerald-600">Jummah Masjid</span>
                        </h2>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Serving the community of Koledanda, Weligama. Dedicated to spiritual
                            growth, education, and transparent community support.
                        </p>
                    </div>

                    {/* --- QUICK LINKS --- */}
                    <div className="grid grid-cols-2 gap-12">
                        <div>
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Portal</h4>
                            <ul className="space-y-2 text-sm font-bold text-slate-600">
                                <li><Link to="/" className="hover:text-emerald-600 transition-colors">Home</Link></li>
                                <li><Link to="/about" className="hover:text-emerald-600 transition-colors">About Us</Link></li>
                                <li><Link to="/information" className="hover:text-emerald-600 transition-colors">Announcements</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Support</h4>
                            <ul className="space-y-2 text-sm font-bold text-slate-600">
                                <li><Link to="/payment" className="hover:text-emerald-600 transition-colors">Pay Contribution</Link></li>
                                <li><Link to="/contact" className="hover:text-emerald-600 transition-colors">Contact Committee</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* --- BOTTOM BAR --- */}
                <div className="pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">

                    <div className="text-slate-400 text-[11px] font-medium tracking-wide">
                        © {currentYear} Muhiyaddeen Jummah Mosque, Koledanda, Weligama. <br className="md:hidden"/>
                        All Rights Reserved.
                    </div>

                    {/* Developer Credits */}
                    <div className="flex items-center gap-4">
                        <div className="text-slate-400 text-[11px] font-medium">
                            Developed by{" "}
                            <a
                                href="https://www.linkedin.com/in/mohamed-shazeen-9806/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold text-slate-600 hover:text-emerald-600 transition-all border-b border-transparent hover:border-emerald-200"
                            >
                                Mohamed Shazeen
                            </a>
                        </div>
                        <div className="h-4 w-[1px] bg-slate-200 hidden md:block"></div>
                        <span className="text-[10px] font-black text-slate-300 bg-slate-50 px-2 py-1 rounded-md uppercase tracking-tighter">
                            v2.1.9
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}