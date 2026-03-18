export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-50 border-t border-slate-200 py-4 px-4 sm:px-6 lg:px-8 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-col md:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500 tracking-tight text-center md:text-left">

                {/* Copyright Section */}
                <div className="leading-relaxed">
                    © {currentYear} Muhiyaddeen Jummah Masjid, Koledanda, Weligama. <br className="sm:hidden" />
                    <span className="whitespace-nowrap">All Rights Reserved.</span>
                </div>

                {/* Developer Section */}
                <div className="flex items-center gap-1">
                    <span>Developed by</span>
                    <a
                        href="https://www.linkedin.com/in/mohamed-shazeen-9806/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 font-semibold hover:underline underline-offset-2"
                    >
                        Mohamed Shazeen
                    </a>
                </div>

            </div>
        </footer>
    );
}