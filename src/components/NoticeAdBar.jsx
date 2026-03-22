import { Megaphone, MapPin, Phone, ArrowUpRight, ShieldCheck } from "lucide-react";

export default function RefinedEliteBar() {
    const ads = [
        {
            shop: "Advertise Here",
            service: "Promote your business to the community",
            address: "Limited slots available",
            phone: "077 588 6565",
            isPromo: true
        },
        { shop: "Elite Tech Repairs", service: "Apple Specialist", address: "Unit 4, Mall", phone: "078 999 8888" },
        {
            shop: "Advertise Here",
            service: "Promote your business to the community",
            address: "Limited slots available",
            phone: "077 588 6565",
            isPromo: true
        },
        { shop: "Tayyib Catering", service: "Bespoke Event Dining", address: "City Delivery", phone: "077 000 1111" }
    ];

    return (
        /* Reduced overall height from 16.6vh to a cleaner 120px-140px range */
        <div className="relative w-full h-[120px] md:h-[140px] bg-[#020617] overflow-hidden border-y border-emerald-500/20 flex items-center">

            {/* Sticky Label Section */}
            <div className="z-30 h-full flex items-center gap-3 px-5 md:px-10 bg-[#020617] border-r border-emerald-500/10 shadow-[20px_0_40px_rgba(2,6,23,1)]">
                <div className="flex h-9 w-9 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                    <Megaphone size={16} className="text-emerald-400" />
                </div>
                <div className="hidden sm:block whitespace-nowrap">
                    <h2 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] leading-none">Verified</h2>
                    <p className="text-slate-500 text-[8px] md:text-[9px] uppercase tracking-widest mt-1.5 font-bold italic">Advertisements</p>
                </div>
            </div>

            {/* Marquee Area */}
            <div className="relative flex-1 h-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <div className="flex flex-nowrap w-max h-full animate-marquee gap-5 items-center px-4 group group-hover:[animation-play-state:paused]">
                    {[...ads, ...ads, ...ads].map((ad, i) => (
                        <div
                            key={i}
                            /* shrink-0 + w-[280px] prevents overlap. h-[75%] creates a clean gap top/bottom */
                            className="relative shrink-0 w-[280px] md:w-[360px] h-[75%] p-3 md:p-4 rounded-xl bg-[#0f172a]/40 border border-emerald-500/10 hover:border-emerald-500/40 transition-all duration-500 group/card flex flex-col justify-between overflow-hidden"
                        >

                            {/* 1. TOP SECTION */}
                            <div className="w-full">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-white font-bold text-xs md:text-sm tracking-tight truncate pr-2">
                                        {ad.shop}
                                    </h3>
                                    <ArrowUpRight size={12} className="text-emerald-400 opacity-40 group-hover/card:opacity-100" />
                                </div>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <ShieldCheck size={9} className="text-emerald-500" />
                                    <span className="text-slate-400 text-[8px] md:text-[9px] uppercase tracking-wider font-bold truncate">
                                        {ad.service}
                                    </span>
                                </div>
                            </div>

                            {/* 2. BOTTOM SECTION */}
                            <div className="pt-2 border-t border-white/5">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-[10px] md:text-[11px] text-emerald-300 font-mono font-medium">
                                        <Phone size={10} className="text-emerald-500" />
                                        {ad.phone}
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[8px] md:text-[10px] text-slate-500 truncate max-w-[120px]">
                                        <MapPin size={9} className="shrink-0" />
                                        <span className="truncate">{ad.address}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Shimmer Effect */}
                            <div className="absolute inset-0 pointer-events-none group-hover/card:animate-shimmer bg-gradient-to-r from-transparent via-emerald-500/[0.03] to-transparent" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}