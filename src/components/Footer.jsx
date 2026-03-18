export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-50 border-t border-slate-200 py-4 px-6 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-[11px] md:text-sm text-slate-500 tracking-tight">

                {/* Copyright Section */}
                <div>
                    © {currentYear} <span className="font-semibold text-slate-700">Muhiyaddeen Jummah Masjid</span>. All rights reserved.
                </div>

                {/* Developer Section */}
                <div>
                    Developed by{" "}
                    <a
                        href="https://www.linkedin.com/in/mohamed-shazeen-9806/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 font-semibold hover:underline underline-offset-2"
                    >
                        Mohamed Shazeen.
                    </a>
                </div>

            </div>
        </footer>
    );
}