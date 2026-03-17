import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Facebook } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-50 border-t border-slate-200 pt-12 pb-8 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

                    {/* 1. BRANDING & ADDRESS */}
                    <div className="col-span-1 md:col-span-1">
                        <h2 className="text-xl font-bold text-slate-900 mb-4">
                            Muhiyaddeen <span className="text-emerald-700">Jummah Masjid</span>
                        </h2>
                        <div className="space-y-3 text-slate-600 text-sm">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" />
                                <p>Koledanda, Weligama,<br/>Sri Lanka</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                                <p>+94 (00) 000 0000</p>
                            </div>
                        </div>
                    </div>

                    {/* 2. NAVIGATION */}
                    <div>
                        <h4 className="font-bold text-slate-900 mb-4">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li><Link to="/" className="hover:text-emerald-700 transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-emerald-700 transition-colors">About Us</Link></li>
                            <li><Link to="/information" className="hover:text-emerald-700 transition-colors">Announcements</Link></li>
                        </ul>
                    </div>

                    {/* 3. SUPPORT */}
                    <div>
                        <h4 className="font-bold text-slate-900 mb-4">Support</h4>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li><Link to="/payment" className="hover:text-emerald-700 transition-colors">Pay Contribution</Link></li>
                            <li><Link to="/contact" className="hover:text-emerald-700 transition-colors">Contact Committee</Link></li>
                            <li><Link to="/faq" className="hover:text-emerald-700 transition-colors">FAQs</Link></li>
                        </ul>
                    </div>

                    {/* 4. SOCIAL/NEWSLETTER (Optional) */}
                    <div>
                        <h4 className="font-bold text-slate-900 mb-4">Follow Us</h4>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-white rounded-full border border-slate-200 text-slate-600 hover:text-emerald-600 transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-white rounded-full border border-slate-200 text-slate-600 hover:text-emerald-600 transition-all">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* --- BOTTOM BAR --- */}
                <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                    <div className="text-slate-500 text-sm">
                        © {currentYear} Muhiyaddeen Jummah Masjid. All rights reserved.
                    </div>
                    <div className="text-slate-400 text-xs">
                        Developed by{" "}
                        <a
                            href="https://www.linkedin.com/in/mohamed-shazeen-9806/"
                            className="text-slate-600 hover:underline font-medium"
                        >
                            Mohamed Shazeen
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}