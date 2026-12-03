export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-50 border-t border-slate-200 py-3 px-3 sm:px-4 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-slate-500 tracking-tight text-center md:text-left">

                {/* Copyright Section */}
                <div className="leading-snug">
                    © {currentYear} Zaviyathul Khairiya Jumua'h Masjid, Colombo 15.
                    <br className="sm:hidden"/>
                    <span className="whitespace-nowrap"> All Rights Reserved.</span>
                </div>

                {/* Policy Links - Now Centered and Slimmer */}
                {/*<div className="flex gap-2 items-center opacity-80">*/}
                {/*    <a href="/privacy-policy" className="hover:text-slate-800">Privacy Policy</a>*/}
                {/*    <span className="text-slate-300">|</span>*/}
                {/*    <a href="/terms-and-conditions" className="hover:text-slate-800">Terms</a>*/}
                {/*    <span className="text-slate-300">|</span>*/}
                {/*    <a href="/refund-policy" className="hover:text-slate-800">Refund Policy</a>*/}
                {/*</div>*/}

                {/* Seylora */}
                <a
                    href="https://www.facebook.com/seylorait"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1.5"
                >
                    <span className="text-[11px] font-medium text-slate-400 sm:text-sm">
                        Developed By
                    </span>

                    <span className="text-[11px] font-bold text-slate-700 transition-colors group-hover:text-orange-500 sm:text-sm">
                        Seylora IT Solutions
                    </span>
                </a>
            </div>
        </footer>
    );
}