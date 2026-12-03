import { useEffect, useState, useRef, useMemo } from "react";
import axios from "axios";
import {
    Maximize2,
    Minimize2,
    Play,
    Pause,
    RefreshCw,
    Clock,
    Calendar,
    Tv,
    TrendingUp,
    Users,
    CheckCircle2,
    Building2,
    ShieldCheck,
    Columns,
    Grid,
    LayoutGrid,
    Eye,
    EyeOff,
    Search,
    Filter,
    ChevronDown,
    ChevronUp,
    SlidersHorizontal,
    Gauge,
    Sparkles
} from "lucide-react";

const API_BASE =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
        ? "https://zkjm-backend.onrender.com/api"
        : "http://localhost:5000/api");

const MONTHS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

const AVAILABLE_YEARS = [2026, 2025, 2024];

export default function TVDisplay() {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1; // 1-12

    // Default to 2026 as requested
    const [selectedYear, setSelectedYear] = useState(2026);
    const [families, setFamilies] = useState([]);
    const [payments, setPayments] = useState([]);
    const [ads, setAds] = useState({ 1: null, 2: null, 3: null });
    const [loading, setLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState(new Date());
    const [refreshCountdown, setRefreshCountdown] = useState(30);

    // Large TV Viewport & Display Controls
    // Persist user preferences in localStorage so refreshes NEVER reset minimized controls or settings
    const [layoutMode, setLayoutMode] = useState("multi-col"); // "multi-col", "matrix", "single-col"
    const [numCols, setNumCols] = useState(() => {
        try {
            const saved = localStorage.getItem("tv_num_cols");
            return saved ? (saved === "auto" ? "auto" : Number(saved)) : "auto";
        } catch {
            return "auto";
        }
    });
    const [showAds, setShowAds] = useState(() => {
        try {
            return localStorage.getItem("tv_show_ads") === "true";
        } catch {
            return false;
        }
    });
    const [density, setDensity] = useState(() => {
        try {
            return localStorage.getItem("tv_density") || "compact";
        } catch {
            return "compact";
        }
    });
    const [filterStatus, setFilterStatus] = useState("all"); // "all", "paid", "unpaid"
    const [searchQuery, setSearchQuery] = useState("");
    const [showControls, setShowControls] = useState(() => {
        try {
            const saved = localStorage.getItem("tv_show_controls");
            // Default to false (minimized) so TV screen is clean, and remember user's minimize setting
            return saved !== null ? saved === "true" : false;
        } catch {
            return false;
        }
    });
    const [compactHeader, setCompactHeader] = useState(false); // Minimize/expand top header

    // Persist preference states across page refreshes
    useEffect(() => {
        try {
            localStorage.setItem("tv_show_controls", String(showControls));
        } catch {}
    }, [showControls]);

    useEffect(() => {
        try {
            localStorage.setItem("tv_num_cols", String(numCols));
        } catch {}
    }, [numCols]);

    useEffect(() => {
        try {
            localStorage.setItem("tv_show_ads", String(showAds));
        } catch {}
    }, [showAds]);

    useEffect(() => {
        try {
            localStorage.setItem("tv_density", density);
        } catch {}
    }, [density]);

    // Track viewport width to dynamically scale columns on large TV displays (1080p, 2K, 4K)
    const [windowWidth, setWindowWidth] = useState(
        typeof window !== "undefined" ? window.innerWidth : 1920
    );

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Auto-scroll controls (Default 1.5x, persisted across refreshes)
    const [autoScroll, setAutoScroll] = useState(true);
    const [scrollSpeed, setScrollSpeed] = useState(() => {
        try {
            const saved = localStorage.getItem("tv_scroll_speed");
            return saved ? Number(saved) : 1.5;
        } catch {
            return 1.5;
        }
    });
    const [showSpeedPopover, setShowSpeedPopover] = useState(false);
    const scrollSpeedRef = useRef(1.5);
    const speedPopoverRef = useRef(null);

    // Return Upward Speed multiplier (default 0.45x so scrolling back up is calm and never "too much")
    const [upSpeedMultiplier, setUpSpeedMultiplier] = useState(() => {
        try {
            const saved = localStorage.getItem("tv_up_speed_mult");
            return saved ? Number(saved) : 0.45;
        } catch {
            return 0.45;
        }
    });
    const upSpeedMultiplierRef = useRef(0.45);

    useEffect(() => {
        upSpeedMultiplierRef.current = Number(upSpeedMultiplier);
        try {
            localStorage.setItem("tv_up_speed_mult", String(upSpeedMultiplier));
        } catch {}
    }, [upSpeedMultiplier]);

    // Keep speed ref in sync and persist to localStorage
    useEffect(() => {
        scrollSpeedRef.current = Number(scrollSpeed);
        try {
            localStorage.setItem("tv_scroll_speed", String(scrollSpeed));
        } catch {}
    }, [scrollSpeed]);

    // Close speed popover on click outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (speedPopoverRef.current && !speedPopoverRef.current.contains(e.target)) {
                setShowSpeedPopover(false);
            }
        };
        if (showSpeedPopover) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [showSpeedPopover]);

    const [isFullscreen, setIsFullscreen] = useState(false);

    // Live clock
    const [currentTime, setCurrentTime] = useState(new Date());

    const scrollContainerRef = useRef(null);
    const scrollAnimationRef = useRef(null);
    const scrollDirectionRef = useRef("down");
    const pauseTimeoutRef = useRef(null);

    // Clock ticker (every second)
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Auto-refresh: ONLY runs timer if auto-scroll is disabled or in matrix mode (content is static)
    // When auto-scrolling is active, refreshes occur EXCLUSIVELY when paused at bottom and top (never mid-page!)
    useEffect(() => {
        if (autoScroll && layoutMode !== "matrix") {
            return;
        }

        const countdownTimer = setInterval(() => {
            setRefreshCountdown((prev) => {
                if (prev <= 1) {
                    fetchData(false);
                    return 60;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(countdownTimer);
    }, [selectedYear, autoScroll, layoutMode]);

    // ==========================================
    // Fetch Data (Payment report + 3 Ad Slots)
    // ==========================================
    const fetchData = async (isInitial = false) => {
        if (isInitial) setLoading(true);

        try {
            const reportPromise = axios.get(`${API_BASE}/public/monthly-report/${selectedYear}`);
            const adsPromise = axios.get(`${API_BASE}/public/ads`);

            const [reportRes, adsRes] = await Promise.allSettled([reportPromise, adsPromise]);

            if (reportRes.status === "fulfilled" && reportRes.value.data) {
                setFamilies(reportRes.value.data.families || []);
                setPayments(reportRes.value.data.payments || []);
            }

            if (adsRes.status === "fulfilled" && adsRes.value.data?.slots) {
                setAds(adsRes.value.data.slots);
            }

            setLastUpdated(new Date());
        } catch (err) {
            console.error("TV display data fetch error:", err);
        } finally {
            if (isInitial) setLoading(false);
        }
    };

    const fetchDataRef = useRef(fetchData);
    useEffect(() => {
        fetchDataRef.current = fetchData;
    });

    useEffect(() => {
        fetchData(true);
    }, [selectedYear]);

    // ==========================================
    // Sort Families (Numerical + Suffix, R at end)
    // ==========================================
    const sortedFamilies = useMemo(() => {
        return [...families].sort((a, b) => {
            const idA = String(a.familyId || "").toUpperCase();
            const idB = String(b.familyId || "").toUpperCase();

            const isRA = idA.startsWith("R");
            const isRB = idB.startsWith("R");
            if (isRA && !isRB) return 1;
            if (!isRA && isRB) return -1;

            const numA = parseInt(idA.match(/\d+/)?.[0] || 0);
            const numB = parseInt(idB.match(/\d+/)?.[0] || 0);
            if (numA !== numB) return numA - numB;

            return idA.localeCompare(idB);
        });
    }, [families]);

    // Fast O(1) payment lookup
    const paymentMap = useMemo(() => {
        const map = new Set();
        payments.forEach((p) => {
            map.add(`${p.family}_${p.month}`);
        });
        return map;
    }, [payments]);

    const isPaid = (familyMongoId, monthIndex) => {
        return paymentMap.has(`${familyMongoId}_${monthIndex}`);
    };

    // Calculate live KPI stats (SAFE: totalCollected is always a number)
    const stats = useMemo(() => {
        const totalFams = sortedFamilies.length;
        if (totalFams === 0) {
            return {
                totalFams: 0,
                paidThisMonth: 0,
                percentage: 0,
                totalCollected: 0
            };
        }

        let paidThisMonthCount = 0;
        let totalCollected = 0;

        sortedFamilies.forEach((f) => {
            if (isPaid(f._id, currentMonth)) {
                paidThisMonthCount++;
            }
        });

        payments.forEach((p) => {
            if (Number(p.year) === Number(selectedYear)) {
                totalCollected += Number(p.amount || 0);
            }
        });

        const pct = totalFams > 0 ? ((paidThisMonthCount / totalFams) * 100).toFixed(0) : 0;
        return {
            totalFams,
            paidThisMonth: paidThisMonthCount,
            percentage: pct,
            totalCollected
        };
    }, [sortedFamilies, payments, paymentMap, currentMonth, selectedYear]);

    // Filter and Search
    const filteredFamilies = useMemo(() => {
        return sortedFamilies.filter((fam) => {
            const isCurrentPaid = isPaid(fam._id, currentMonth);
            if (filterStatus === "paid" && !isCurrentPaid) return false;
            if (filterStatus === "unpaid" && isCurrentPaid) return false;

            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase().trim();
                const matchId = String(fam.familyId || "").toLowerCase().includes(q);
                const matchName = String(fam.headName || "").toLowerCase().includes(q);
                const matchTitle = String(fam.headTitle || "").toLowerCase().includes(q);
                return matchId || matchName || matchTitle;
            }
            return true;
        });
    }, [sortedFamilies, filterStatus, searchQuery, currentMonth, paymentMap]);

    // Calculate effective columns adaptively according to screen size (guarantees ~400px+ per col)
    const effectiveNumCols = useMemo(() => {
        if (layoutMode !== "multi-col") return 1;
        if (numCols !== "auto") return Number(numCols);

        // Screen-Adaptive: on large screens, show lot of numbers of family data on one viewport
        const avail = showAds ? windowWidth * 0.75 : windowWidth;
        if (avail >= 2600) return 6; // 4K TV / Large Display wall (600px+ per col)
        if (avail >= 2100) return 5; // 2K Display / Ultrawide TV (450px+ per col)
        if (avail >= 1650) return 4; // 1080p Full HD TV (420px+ per col)
        if (avail >= 1250) return 3; // Large desktop / wide window (420px+ per col)
        if (avail >= 800) return 2;  // Standard laptop / tablet (400px+ per col)
        return 1;
    }, [numCols, windowWidth, showAds, layoutMode]);

    // Split families across columns for large screens
    const columnsData = useMemo(() => {
        if (layoutMode !== "multi-col" || effectiveNumCols <= 1) {
            return [filteredFamilies];
        }
        const perCol = Math.ceil(filteredFamilies.length / effectiveNumCols);
        const cols = [];
        for (let i = 0; i < effectiveNumCols; i++) {
            const slice = filteredFamilies.slice(i * perCol, (i + 1) * perCol);
            if (slice.length > 0) cols.push(slice);
        }
        return cols.length > 0 ? cols : [filteredFamilies];
    }, [filteredFamilies, effectiveNumCols, layoutMode]);

    // ==========================================
    // Smooth TV Auto-Scroll Animation (Delta-time 60 FPS Engine)
    // ==========================================
    useEffect(() => {
        if (!autoScroll || loading || layoutMode === "matrix") {
            if (scrollAnimationRef.current) cancelAnimationFrame(scrollAnimationRef.current);
            return;
        }

        const container = scrollContainerRef.current;
        if (!container) return;

        let isPaused = false;
        let lastTime = performance.now();
        let scrollPos = container.scrollTop;

        const step = (now) => {
            if (!container) return;

            // Frame delta in milliseconds (capped to prevent jumps)
            const deltaMs = Math.min(now - lastTime, 50);
            lastTime = now;

            if (isPaused) {
                scrollAnimationRef.current = requestAnimationFrame(step);
                return;
            }

            const speed = scrollSpeedRef.current || 1.5;
            // Constant pixels per second based on real wall-clock time
            const pxToMove = (speed * 60) * (deltaMs / 1000);
            const maxScroll = container.scrollHeight - container.clientHeight;

            if (maxScroll <= 0) {
                scrollAnimationRef.current = requestAnimationFrame(step);
                return;
            }

            if (scrollDirectionRef.current === "down") {
                scrollPos += pxToMove;
                container.scrollTop = Math.round(scrollPos);

                if (scrollPos >= maxScroll - 1) {
                    scrollPos = maxScroll;
                    container.scrollTop = maxScroll;
                    isPaused = true;
                    // REACHED BOTTOM: Quietly refresh data while paused at bottom (never mid-page!)
                    fetchDataRef.current?.(false);
                    pauseTimeoutRef.current = setTimeout(() => {
                        scrollDirectionRef.current = "up";
                        isPaused = false;
                        lastTime = performance.now();
                    }, 4000); // 4 sec pause at bottom
                }
            } else {
                // Return upward at calm, gentle speed (calibrated so reverse reading is never "too much")
                const mult = upSpeedMultiplierRef.current || 0.45;
                const upPxToMove = pxToMove * mult;
                scrollPos -= upPxToMove;
                container.scrollTop = Math.round(scrollPos);

                if (scrollPos <= 1) {
                    scrollPos = 0;
                    container.scrollTop = 0;
                    isPaused = true;
                    // REACHED TOP: Quietly refresh data while paused at top (never mid-page!)
                    fetchDataRef.current?.(false);
                    pauseTimeoutRef.current = setTimeout(() => {
                        scrollDirectionRef.current = "down";
                        isPaused = false;
                        lastTime = performance.now();
                    }, 4000); // 4 sec pause at top
                }
            }

            scrollAnimationRef.current = requestAnimationFrame(step);
        };

        lastTime = performance.now();
        scrollAnimationRef.current = requestAnimationFrame(step);

        return () => {
            if (scrollAnimationRef.current) cancelAnimationFrame(scrollAnimationRef.current);
            if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
        };
    }, [autoScroll, loading, filteredFamilies.length, layoutMode, effectiveNumCols]);

    // Fullscreen toggle helper
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
            setIsFullscreen(true);
        } else {
            if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
            setIsFullscreen(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-[#050a14] text-white flex flex-col overflow-hidden font-sans select-none antialiased subpixel-antialiased">
            {/* ==================================================== */}
            {/* TOP BROADCAST BANNER (Ultra-Slim 1/6th Height Single Row) */}
            {/* ==================================================== */}
            <header className="bg-slate-900 border-b-2 border-emerald-500/70 px-4 py-1.5 flex items-center justify-between shadow-xl flex-shrink-0 min-h-[38px] text-xs">
                {/* Left: Single-line Masjid Branding with Official Logo & Year */}
                <div className="flex items-center gap-2 flex-shrink-0">
                    <img
                        src="/mosque-logo.png"
                        alt="Zaviyathul Khairiya Jumua'h Masjid Colombo 15 Logo"
                        className="w-7 h-7 md:w-8 md:h-8 rounded-full object-contain bg-white p-0.5 border border-emerald-400 shadow-md shadow-emerald-950/60 flex-shrink-0"
                    />
                    <div className="flex items-center gap-1.5 font-bold">
                        <span className="text-[12.5px] md:text-[13.5px] font-black tracking-wide text-white uppercase drop-shadow truncate">
                            Zaviyathul Khairiya Jumua'h Masjid
                        </span>
                        <span className="text-[9px] bg-emerald-500/20 text-emerald-300 font-black px-1.5 py-0.5 rounded border border-emerald-400/50 tracking-wider">
                            COLOMBO 15
                        </span>
                        <span className="text-[9.5px] bg-emerald-500/30 text-emerald-200 font-mono font-black px-1.5 py-0.5 rounded border border-emerald-400/50">
                            {selectedYear}
                        </span>
                    </div>
                </div>

                {/* Center: Live Stats Ticker (Clear, High-Contrast Inline for Elderly Viewers) */}
                <div className="hidden md:flex items-center gap-3.5 bg-slate-950 border border-slate-700/80 px-3 py-1 rounded-md shadow-inner text-[11px] font-bold">
                    <div className="flex items-center gap-1.5">
                        <Users className="text-cyan-400" size={13} />
                        <span className="text-slate-300 uppercase text-[9.5px] font-bold">Families:</span>
                        <span className="text-white font-black text-xs">{stats.totalFams}</span>
                    </div>
                    <div className="h-3 w-px bg-slate-700"></div>
                    <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="text-emerald-400" size={13} />
                        <span className="text-slate-300 uppercase text-[9.5px] font-bold">{MONTHS[currentMonth - 1]} Paid:</span>
                        <span className="text-emerald-300 font-black text-xs">
                            {stats.paidThisMonth} <span className="text-[10px] text-emerald-300 font-bold">({stats.percentage}%)</span>
                        </span>
                    </div>
                    <div className="h-3 w-px bg-slate-700"></div>
                    <div className="flex items-center gap-1.5">
                        <TrendingUp className="text-amber-400" size={13} />
                        <span className="text-slate-300 uppercase text-[9.5px] font-bold">{selectedYear} Collected:</span>
                        <span className="text-amber-300 font-black text-xs">
                            Rs. {(stats.totalCollected || 0).toLocaleString()}
                        </span>
                    </div>
                </div>

                {/* Right: Live Indicator, Digital Clock & TV Controls */}
                <div className="flex items-center gap-2 flex-shrink-0">
                    {/* Live Indicator */}
                    <div className="flex items-center gap-1 bg-emerald-950/80 border border-emerald-500/50 px-1.5 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                        <span className="text-[8.5px] font-black text-emerald-300 tracking-wider">LIVE</span>
                    </div>

                    {/* Single-line Digital Clock */}
                    <div className="flex items-center gap-1 font-mono text-[11px] font-black text-white bg-slate-950/90 px-2 py-0.5 rounded border border-slate-800">
                        <Clock size={11} className="text-emerald-400" />
                        <span>{currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>
                    </div>

                    {/* TV Quick Actions */}
                    <div className="flex items-center gap-0.5 bg-slate-800/80 p-0.5 rounded border border-slate-700">
                        {/* Toggle Toolbar Button */}
                        <button
                            onClick={() => setShowControls(!showControls)}
                            title={showControls ? "Hide Controls Toolbar" : "Show Controls Toolbar"}
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 transition ${
                                showControls
                                    ? "bg-slate-700 text-white"
                                    : "bg-emerald-600/40 text-emerald-200 border border-emerald-500/50 hover:bg-emerald-600 hover:text-white"
                            }`}
                        >
                            <SlidersHorizontal size={11} />
                            <span className="hidden sm:inline">Controls</span>
                            {showControls ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                        </button>

                        <button
                            onClick={() => setAutoScroll(!autoScroll)}
                            title={autoScroll ? "Pause Auto-Scroll" : "Resume Auto-Scroll"}
                            className={`p-1 rounded transition ${
                                autoScroll ? "bg-emerald-600 text-white" : "hover:bg-slate-700 text-slate-300"
                            }`}
                        >
                            {autoScroll ? <Pause size={12} /> : <Play size={12} />}
                        </button>

                        {/* Speed Adjustment Button & Slider Popover */}
                        <div className="relative" ref={speedPopoverRef}>
                            <button
                                onClick={() => setShowSpeedPopover(!showSpeedPopover)}
                                title="Adjust Auto-Scroll Speed (Click for Slider)"
                                className={`px-1.5 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 transition ${
                                    showSpeedPopover
                                        ? "bg-emerald-600 text-white"
                                        : "hover:bg-slate-700 text-slate-300"
                                }`}
                            >
                                <Gauge size={11} className={scrollSpeed > 0 ? "text-emerald-400" : "text-slate-400"} />
                                <span className="font-mono text-[9.5px]">{Number(scrollSpeed).toFixed(1)}x</span>
                            </button>

                            {/* Popover Slider */}
                            {showSpeedPopover && (
                                <div className="absolute right-0 top-full mt-2 w-64 p-3 bg-slate-900/98 border border-slate-700 rounded-xl shadow-2xl z-50 text-white flex flex-col gap-2.5 backdrop-blur-md">
                                    <div className="flex items-center justify-between text-xs font-bold border-b border-slate-800 pb-1.5">
                                        <div className="flex items-center gap-1.5 text-emerald-400">
                                            <Gauge size={13} />
                                            <span>Scroll Speed</span>
                                        </div>
                                        <span className="font-mono bg-emerald-950 px-2 py-0.5 rounded text-emerald-300 border border-emerald-500/40 text-[10px]">
                                            {Number(scrollSpeed).toFixed(1)}x ({scrollSpeed <= 0.6 ? "Slow" : scrollSpeed <= 1.6 ? "Normal" : scrollSpeed <= 2.8 ? "Fast" : "Turbo"})
                                        </span>
                                    </div>

                                    {/* Range Slider */}
                                    <div className="space-y-1">
                                        <input
                                            type="range"
                                            min="0.2"
                                            max="6.0"
                                            step="0.1"
                                            value={scrollSpeed}
                                            onChange={(e) => setScrollSpeed(parseFloat(e.target.value))}
                                            className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                                        />
                                        <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                                            <span>0.2x (Slow)</span>
                                            <span>1.5x (4-Col)</span>
                                            <span>6.0x (Max)</span>
                                        </div>
                                    </div>

                                    {/* Quick Presets */}
                                    <div className="grid grid-cols-4 gap-1 pt-1 border-t border-slate-800">
                                        {[
                                            { label: "0.6x Slow", val: 0.6 },
                                            { label: "1.4x Normal", val: 1.4 },
                                            { label: "2.2x Fast", val: 2.2 },
                                            { label: "3.8x Turbo", val: 3.8 }
                                        ].map((p) => (
                                            <button
                                                key={p.val}
                                                onClick={() => setScrollSpeed(p.val)}
                                                className={`py-1 rounded text-[10px] font-mono font-bold transition ${
                                                    Math.abs(scrollSpeed - p.val) < 0.15
                                                        ? "bg-emerald-600 text-white shadow"
                                                        : "bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800"
                                                }`}
                                            >
                                                {p.label}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Return Upward Speed Control (Calibrated so reverse scrolling is never "too much") */}
                                    <div className="pt-2 border-t border-slate-800 space-y-1">
                                        <div className="flex justify-between items-center text-[10px] text-slate-300 font-bold">
                                            <span>Return Upward Speed:</span>
                                            <span className="font-mono text-emerald-300 text-[10px]">
                                                {Math.round(upSpeedMultiplier * 100)}% of Down
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-4 gap-1">
                                            {[
                                                { label: "35% Slow", val: 0.35 },
                                                { label: "45% Calm", val: 0.45 },
                                                { label: "60% Med", val: 0.60 },
                                                { label: "100% Same", val: 1.0 }
                                            ].map((m) => (
                                                <button
                                                    key={m.val}
                                                    onClick={() => setUpSpeedMultiplier(m.val)}
                                                    className={`py-0.5 rounded text-[9.5px] font-mono font-bold transition ${
                                                        Math.abs(upSpeedMultiplier - m.val) < 0.05
                                                            ? "bg-emerald-600 text-white shadow"
                                                            : "bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800"
                                                    }`}
                                                >
                                                    {m.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                        <button
                            onClick={() => fetchData(false)}
                            title="Refresh Data"
                            className="p-1 rounded hover:bg-slate-700 text-slate-300 transition"
                        >
                            <RefreshCw size={12} className={loading ? "animate-spin text-emerald-400" : ""} />
                        </button>
                        <button
                            onClick={toggleFullscreen}
                            title="Toggle Fullscreen"
                            className="p-1 rounded hover:bg-slate-700 text-slate-300 transition"
                        >
                            {isFullscreen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* ==================================================== */}
            {/* LARGE TV CONTROL STRIP (Layout, Columns, Ads, Year) */}
            {/* ==================================================== */}
            {showControls && (
                <div className="bg-slate-900/90 border-b border-slate-800 px-5 py-1.5 flex flex-wrap items-center justify-between gap-3 text-xs flex-shrink-0 transition-all duration-200">
                {/* Left: Viewport Mode & Column Controls */}
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        TV Layout:
                    </span>

                    {/* View Modes */}
                    <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                        <button
                            onClick={() => setLayoutMode("multi-col")}
                            className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1 transition ${
                                layoutMode === "multi-col"
                                    ? "bg-emerald-600 text-white shadow"
                                    : "text-slate-400 hover:text-white"
                            }`}
                            title="Multi-column table layout across large TV"
                        >
                            <Columns size={12} />
                            Multi-Column
                        </button>

                        <button
                            onClick={() => setLayoutMode("matrix")}
                            className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1 transition ${
                                layoutMode === "matrix"
                                    ? "bg-emerald-600 text-white shadow"
                                    : "text-slate-400 hover:text-white"
                            }`}
                            title="Fit all families on one screen viewport without scrolling"
                        >
                            <LayoutGrid size={12} />
                            Fit All Viewport (Matrix)
                        </button>

                        <button
                            onClick={() => setLayoutMode("single-col")}
                            className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1 transition ${
                                layoutMode === "single-col"
                                    ? "bg-emerald-600 text-white shadow"
                                    : "text-slate-400 hover:text-white"
                            }`}
                            title="Single wide table"
                        >
                            <Grid size={12} />
                            Single Table
                        </button>
                    </div>

                    {/* Column Count Selector (Visible in Multi-Column mode) */}
                    {layoutMode === "multi-col" && (
                        <div className="flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded-lg border border-slate-800">
                            <span className="text-[10px] text-slate-400 font-semibold mr-1">Columns:</span>
                            <button
                                onClick={() => setNumCols("auto")}
                                className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${
                                    numCols === "auto"
                                        ? "bg-emerald-600 text-white shadow"
                                        : "text-slate-400 hover:text-white"
                                }`}
                                title="Auto-adjust columns to screen size (shows maximum data on large screen)"
                            >
                                Auto ({effectiveNumCols})
                            </button>
                            {[2, 3, 4, 5, 6].map((col) => (
                                <button
                                    key={col}
                                    onClick={() => {
                                        setNumCols(col);
                                        // Auto-tune speed for multi-column density so it never feels slow
                                        if (col >= 4 && scrollSpeed < 1.4) {
                                            setScrollSpeed(col === 4 ? 1.6 : col === 5 ? 2.0 : 2.5);
                                        }
                                    }}
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition ${
                                        numCols === col
                                            ? "bg-emerald-500/30 text-emerald-300 border border-emerald-500/50"
                                            : "text-slate-400 hover:text-white"
                                    }`}
                                >
                                    {col}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Density Selector */}
                    <div className="flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded-lg border border-slate-800">
                        <span className="text-[10px] text-slate-400 font-semibold mr-1">Density:</span>
                        {[
                            { id: "normal", label: "Normal" },
                            { id: "compact", label: "Compact" },
                            { id: "ultra", label: "Ultra-Fit" }
                        ].map((d) => (
                            <button
                                key={d.id}
                                onClick={() => setDensity(d.id)}
                                className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${
                                    density === d.id
                                        ? "bg-emerald-500/30 text-emerald-300 border border-emerald-500/50"
                                        : "text-slate-400 hover:text-white"
                                }`}
                            >
                                {d.label}
                            </button>
                        ))}
                    </div>

                    {/* Scroll Speed Controls inside Toolbar (0.2x to 6.0x with Quick Boost) */}
                    <div className="flex items-center gap-1.5 bg-slate-950 px-2.5 py-0.5 rounded-lg border border-slate-800">
                        <Gauge size={12} className="text-emerald-400 flex-shrink-0" />
                        <span className="text-[10px] text-slate-300 font-bold whitespace-nowrap">
                            Speed:
                        </span>
                        <button
                            onClick={() => setScrollSpeed((prev) => Math.max(0.2, parseFloat((prev - 0.2).toFixed(1))))}
                            className="w-4 h-4 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-black flex items-center justify-center transition"
                            title="Decrease speed by 0.2x"
                        >
                            –
                        </button>
                        <input
                            type="range"
                            min="0.2"
                            max="6.0"
                            step="0.1"
                            value={scrollSpeed}
                            onChange={(e) => setScrollSpeed(parseFloat(e.target.value))}
                            className="w-16 md:w-24 accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                            title={`Scroll Speed: ${Number(scrollSpeed).toFixed(1)}x`}
                        />
                        <button
                            onClick={() => setScrollSpeed((prev) => Math.min(6.0, parseFloat((prev + 0.2).toFixed(1))))}
                            className="w-4 h-4 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-black flex items-center justify-center transition"
                            title="Increase speed by 0.2x"
                        >
                            +
                        </button>
                        <span className="font-mono text-[10.5px] text-emerald-300 font-black w-8 text-right">
                            {Number(scrollSpeed).toFixed(1)}x
                        </span>
                        {/* Quick Presets for Multi-Column Display */}
                        <div className="hidden xl:flex items-center gap-1 ml-1 border-l border-slate-800 pl-1.5">
                            {[
                                { label: "1x", val: 1.0 },
                                { label: "1.6x", val: 1.6 },
                                { label: "2.5x", val: 2.5 },
                                { label: "4x", val: 4.0 }
                            ].map((p) => (
                                <button
                                    key={p.val}
                                    onClick={() => setScrollSpeed(p.val)}
                                    className={`px-1.5 py-0.2 rounded text-[9.5px] font-mono font-bold transition ${
                                        Math.abs(scrollSpeed - p.val) < 0.2
                                            ? "bg-emerald-600 text-white shadow"
                                            : "bg-slate-900 text-slate-400 hover:text-white"
                                    }`}
                                >
                                    {p.label}
                                </button>
                            ))}
                            {/* Upward return speed quick toggle */}
                            <button
                                onClick={() => {
                                    const next = upSpeedMultiplier <= 0.35 ? 0.45 : upSpeedMultiplier <= 0.45 ? 0.6 : 0.35;
                                    setUpSpeedMultiplier(next);
                                }}
                                className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold transition bg-slate-900 border border-slate-700 text-emerald-300 hover:text-white ml-1"
                                title="Click to cycle Return Upward Speed (Calm 45% / Medium 60% / Slow 35%)"
                            >
                                Up: {Math.round(upSpeedMultiplier * 100)}%
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right: Year, Ads Toggle, Filter, and Search */}
                <div className="flex items-center gap-2">
                    {/* Year Selector */}
                    <div className="flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded-lg border border-slate-800">
                        <Calendar size={12} className="text-emerald-400" />
                        <span className="text-[10px] text-slate-400 font-bold mr-1">Year:</span>
                        {AVAILABLE_YEARS.map((yr) => (
                            <button
                                key={yr}
                                onClick={() => setSelectedYear(yr)}
                                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition ${
                                    selectedYear === yr
                                        ? "bg-emerald-600 text-white shadow"
                                        : "text-slate-400 hover:text-white"
                                }`}
                            >
                                {yr}
                            </button>
                        ))}
                    </div>

                    {/* Ads Sidebar Toggle */}
                    <button
                        onClick={() => setShowAds(!showAds)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition border ${
                            showAds
                                ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                                : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"
                        }`}
                        title="Toggle Sponsor Ads Panel on Right"
                    >
                        {showAds ? <Eye size={12} /> : <EyeOff size={12} />}
                        <span>{showAds ? "Ads Visible (Split)" : "Full Board (100% Width)"}</span>
                    </button>

                    {/* Status Filter */}
                    <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                        <button
                            onClick={() => setFilterStatus("all")}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${
                                filterStatus === "all"
                                    ? "bg-slate-800 text-white"
                                    : "text-slate-400 hover:text-white"
                            }`}
                        >
                            All ({sortedFamilies.length})
                        </button>
                        <button
                            onClick={() => setFilterStatus("paid")}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${
                                filterStatus === "paid"
                                    ? "bg-emerald-950/80 text-emerald-300 border border-emerald-500/40"
                                    : "text-slate-400 hover:text-white"
                            }`}
                        >
                            Paid in {MONTHS[currentMonth - 1]}
                        </button>
                        <button
                            onClick={() => setFilterStatus("unpaid")}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${
                                filterStatus === "unpaid"
                                    ? "bg-rose-950/80 text-rose-300 border border-rose-500/40"
                                    : "text-slate-400 hover:text-white"
                            }`}
                        >
                            Pending
                        </button>
                    </div>

                    {/* Quick Search */}
                    <div className="relative">
                        <Search size={11} className="absolute left-2 top-2 text-slate-500" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Find ID / Name..."
                            className="bg-slate-950 border border-slate-800 rounded-lg pl-6 pr-2 py-0.5 text-[11px] text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 w-28 md:w-36 transition"
                        />
                    </div>

                    {/* Dedicated Minimize Button on the Toolbar */}
                    <button
                        onClick={() => setShowControls(false)}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-400 hover:text-white bg-slate-950 hover:bg-slate-800 border border-slate-800 flex items-center gap-1 transition flex-shrink-0 shadow-sm"
                        title="Minimize / Hide this Controls Toolbar"
                    >
                        <ChevronUp size={13} />
                        <span>Minimize</span>
                    </button>
                </div>
            </div>
            )}

            {/* Quick Pull-Down Tab when Toolbar is Minimized */}
            {!showControls && (
                <div className="flex justify-center -mb-2 z-20 pointer-events-none">
                    <button
                        onClick={() => setShowControls(true)}
                        className="pointer-events-auto bg-slate-900/95 hover:bg-emerald-700 text-slate-400 hover:text-white text-[10px] font-bold px-3.5 py-0.5 rounded-b-lg border-x border-b border-slate-700 shadow-lg flex items-center gap-1.5 transition"
                        title="Click to expand TV Controls Toolbar"
                    >
                        <SlidersHorizontal size={11} className="text-emerald-400" />
                        <span>Show Controls Toolbar</span>
                        <ChevronDown size={12} />
                    </button>
                </div>
            )}

            {/* ==================================================== */}
            {/* MAIN TV SCREEN CONTENT (Full Screen or Split with Ads) */}
            {/* ==================================================== */}
            <div className="flex-1 flex overflow-hidden">
                {/* ================================================ */}
                {/* REPORT DISPLAY AREA (100% or 75% when Ads shown) */}
                {/* ================================================ */}
                <div
                    className={`${
                        showAds ? "w-[75%] border-r border-slate-800" : "w-full"
                    } flex flex-col bg-slate-950 overflow-hidden transition-all duration-300`}
                >
                    {/* Viewport Content */}

                    {/* Viewport Content */}
                    {loading && families.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3">
                            <RefreshCw className="animate-spin text-emerald-400" size={36} />
                            <div className="text-base font-bold text-slate-300">
                                Loading {selectedYear} Family Payment Report...
                            </div>
                            <div className="text-xs text-slate-500">
                                Connecting to Mosque Live Signage Database
                            </div>
                        </div>
                    ) : filteredFamilies.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-2">
                            <div className="text-base font-semibold">No family records match this filter for {selectedYear}.</div>
                            <button
                                onClick={() => {
                                    setFilterStatus("all");
                                    setSearchQuery("");
                                }}
                                className="text-xs text-emerald-400 underline hover:text-emerald-300"
                            >
                                Reset Filters
                            </button>
                        </div>
                    ) : layoutMode === "matrix" ? (
                        /* ============================================== */
                        /* MODE A: FIT ALL IN VIEWPORT (High-Density Grid) */
                        /* ============================================== */
                        <div className="flex-1 flex flex-col overflow-hidden p-3">
                            {/* Matrix Legend Header */}
                            <div className="flex items-center justify-between pb-2 text-[11px] text-slate-400 border-b border-slate-800/80 mb-2">
                                <div className="flex items-center gap-3">
                                    <span className="font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                                        <Sparkles size={13} className="text-emerald-400" />
                                        All Families Viewport Matrix ({filteredFamilies.length} Families • {selectedYear})
                                    </span>
                                    <span className="flex items-center gap-1 text-emerald-400 font-bold">
                                        <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block"></span> Paid
                                    </span>
                                    <span className="flex items-center gap-1 text-amber-300 font-bold">
                                        <span className="w-2.5 h-2.5 rounded bg-amber-500/40 border border-amber-500/60 inline-block"></span> Current Month ({MONTHS[currentMonth - 1]})
                                    </span>
                                    <span className="flex items-center gap-1 text-rose-400 font-bold">
                                        <span className="w-2.5 h-2.5 rounded bg-rose-950 border border-rose-800 inline-block"></span> Arrears
                                    </span>
                                </div>
                                <div className="text-slate-500 text-[10px]">
                                    One Viewport Mode • Showing all records simultaneously
                                </div>
                            </div>

                            {/* Dense Matrix Cards Container */}
                            <div
                                ref={scrollContainerRef}
                                className={`flex-1 overflow-y-auto no-scrollbar grid gap-1.5 ${
                                    density === "ultra"
                                        ? "grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8"
                                        : density === "compact"
                                        ? "grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7"
                                        : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
                                }`}
                            >
                                {filteredFamilies.map((fam, idx) => {
                                    const arrears = Number(fam.totalArrears || fam.arrears || 0);
                                    const isCurrentPaid = isPaid(fam._id, currentMonth);

                                    return (
                                        <div
                                            key={fam._id || idx}
                                            className={`p-1.5 rounded-lg border-2 transition flex flex-col justify-between ${
                                                isCurrentPaid
                                                    ? "bg-[#091528] border-emerald-500/60 shadow-md shadow-emerald-950/60"
                                                    : arrears > 0
                                                    ? "bg-[#140a12] border-rose-600/70"
                                                    : "bg-[#0b1324] border-slate-700"
                                            }`}
                                        >
                                            {/* Top Row: ID, Name, Arrears (High Contrast, Full Name) */}
                                            <div className="flex items-start justify-between gap-1 text-[11px] mb-1">
                                                <div className="flex items-start gap-1.5 flex-1 min-w-0 pr-1">
                                                    <span className="font-mono font-black text-cyan-300 bg-slate-950 px-1 py-0.5 rounded text-[10px] border border-cyan-500/40 flex-shrink-0 mt-0.5">
                                                        {fam.familyId}
                                                    </span>
                                                    <span className="font-extrabold text-white text-[11.5px] leading-tight break-words drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
                                                        {fam.headTitle ? <span className="text-amber-300 mr-1 text-[10px] font-bold">{fam.headTitle}</span> : null}
                                                        {fam.headName}
                                                    </span>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    {arrears > 0 ? (
                                                        <span className="text-[9.5px] font-mono font-black text-rose-100 bg-rose-700 px-1.5 py-0.5 rounded border border-rose-400 shadow-sm">
                                                            -Rs.{(arrears || 0).toLocaleString()}
                                                        </span>
                                                    ) : (
                                                        <span className="text-[9.5px] font-black text-emerald-300 bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-500/60 shadow-sm">
                                                            ✓ Clear
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            {/* 12 Months Mini-Pills (Jan to Dec) */}
                                            <div className="grid grid-cols-12 gap-0.5 text-center">
                                                {MONTHS.map((m, mIdx) => {
                                                    const mNum = mIdx + 1;
                                                    const paid = isPaid(fam._id, mNum);
                                                    const isThisMonth = mNum === currentMonth;

                                                    return (
                                                        <div
                                                            key={m}
                                                            title={`${m} ${selectedYear}: ${paid ? "Paid" : mNum < currentMonth ? "Unpaid" : "Upcoming"}`}
                                                            className={`h-3 rounded-[2px] flex items-center justify-center text-[7.5px] font-mono font-black transition ${
                                                                paid
                                                                    ? "bg-emerald-400 text-slate-950"
                                                                    : isThisMonth
                                                                    ? "bg-amber-950 border border-amber-400 text-amber-300"
                                                                    : mNum < currentMonth
                                                                    ? "bg-rose-950 border border-rose-500 text-rose-300"
                                                                    : "bg-slate-800 text-slate-400"
                                                            }`}
                                                        >
                                                            {paid ? "✓" : m[0]}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ) : (
                        /* ============================================== */
                        /* MODE B: MULTI-COLUMN / SINGLE COLUMN TABLE     */
                        /* ============================================== */
                        <div
                            ref={scrollContainerRef}
                            className="flex-1 overflow-y-auto no-scrollbar overflow-x-hidden"
                        >
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: `repeat(${columnsData.length}, minmax(0, 1fr))`
                                }}
                                className="divide-x divide-slate-800/80 w-full"
                            >
                                {columnsData.map((colFamilies, colIdx) => (
                                    <div key={colIdx} className="flex flex-col border-b lg:border-b-0 border-slate-800 w-full min-w-0 overflow-hidden">
                                        {/* Sticky Table Header for this column (STRICTLY SINGLE LINE • High Contrast for TV) */}
                                        <div className="sticky top-0 z-10 bg-slate-900 border-b-2 border-emerald-500 text-slate-100 text-[10px] font-black uppercase tracking-wider flex items-center px-1.5 py-1.5 shadow-lg whitespace-nowrap min-h-[32px] w-full overflow-hidden">
                                            <div className="w-8 sm:w-9 font-mono text-cyan-300 font-black flex-shrink-0 whitespace-nowrap">ID</div>
                                            <div className="flex-1 min-w-0 flex items-center gap-1 pr-1 whitespace-nowrap overflow-hidden">
                                                <span className="text-white font-black text-[10.5px] whitespace-nowrap flex-shrink-0">
                                                    Head of Family
                                                </span>
                                                {colFamilies.length > 0 && (
                                                    <span className="text-[8px] font-mono font-bold text-emerald-200 bg-emerald-950 px-1 py-0.2 rounded border border-emerald-500/50 normal-case whitespace-nowrap flex-shrink-0 shadow-sm hidden xl:inline">
                                                        #{colFamilies[0]?.familyId}–#{colFamilies[colFamilies.length - 1]?.familyId}
                                                    </span>
                                                )}
                                            </div>
                                            {density !== "ultra" && (
                                                <div className="w-7 sm:w-8 text-right font-mono pr-1 text-slate-200 text-[9.5px] font-black flex-shrink-0 whitespace-nowrap">
                                                    Fee
                                                </div>
                                            )}
                                            <div className="grid grid-cols-12 w-[140px] sm:w-[152px] text-center font-mono text-[8.5px] gap-[1px] flex-shrink-0 whitespace-nowrap">
                                                {MONTHS.map((m, idx) => (
                                                    <div
                                                        key={m}
                                                        className={`py-0.5 rounded font-black ${
                                                            idx + 1 === currentMonth
                                                                ? "bg-emerald-500 text-slate-950 shadow-md ring-1 ring-emerald-300"
                                                                : "text-slate-100 bg-slate-800/90 border border-slate-700"
                                                        }`}
                                                    >
                                                        {m[0]}
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="w-12 sm:w-14 text-right font-mono pr-0.5 text-amber-300 font-black text-[9.5px] flex-shrink-0 whitespace-nowrap">
                                                Arrears
                                            </div>
                                        </div>

                                        {/* Rows for this column (High-Contrast Zebra Striping for Elderly Visibility) */}
                                        <div className="divide-y divide-slate-800/70">
                                            {colFamilies.map((fam, rIdx) => {
                                                const arrears = Number(fam.totalArrears || fam.arrears || 0);
                                                const isCurrentPaid = isPaid(fam._id, currentMonth);

                                                return (
                                                    <div
                                                        key={fam._id || rIdx}
                                                        className={`flex items-center px-1.5 ${
                                                            density === "ultra"
                                                                ? "py-0.5 text-[10px]"
                                                                : density === "compact"
                                                                ? "py-1 text-[10.5px]"
                                                                : "py-1.5 text-[11px]"
                                                        } transition duration-150 border-b border-slate-800/70 w-full overflow-hidden ${
                                                            rIdx % 2 === 0 ? "bg-[#060c18]" : "bg-[#0e172a]"
                                                        } hover:bg-slate-800`}
                                                    >
                                                        {/* ID: Crisp Bright Cyan */}
                                                        <div className="w-8 sm:w-9 font-mono font-black text-cyan-300 text-[11px] flex-shrink-0 whitespace-nowrap drop-shadow-sm">
                                                            {fam.familyId}
                                                        </div>

                                                        {/* Head Name: Pure Stark White with Text Shadow */}
                                                        <div className="flex-1 min-w-0 pr-1 overflow-hidden">
                                                            <div
                                                                className="font-extrabold text-white text-[11px] md:text-[11.5px] leading-tight line-clamp-2"
                                                                title={`${fam.headTitle ? fam.headTitle + " " : ""}${fam.headName}`}
                                                            >
                                                                {fam.headTitle ? (
                                                                    <span className="text-amber-300 font-bold mr-1 text-[9.5px]">
                                                                        {fam.headTitle}
                                                                    </span>
                                                                ) : null}
                                                                <span>{fam.headName}</span>
                                                            </div>
                                                        </div>

                                                        {/* Monthly Fee (hidden in ultra) */}
                                                        {density !== "ultra" && (
                                                            <div className="w-7 sm:w-8 text-right font-mono text-slate-100 pr-1 text-[9.5px] font-bold flex-shrink-0 whitespace-nowrap">
                                                                {fam.monthlyAmount ? `${fam.monthlyAmount}` : "—"}
                                                            </div>
                                                        )}

                                                        {/* 12 Months Indicators: High Contrast Bright Badges */}
                                                        <div className="grid grid-cols-12 w-[140px] sm:w-[152px] text-center font-mono gap-[1px] flex-shrink-0">
                                                            {MONTHS.map((_, mIdx) => {
                                                                const mNum = mIdx + 1;
                                                                const paid = isPaid(fam._id, mNum);
                                                                const isThisMonth = mNum === currentMonth;

                                                                return (
                                                                    <div
                                                                        key={mNum}
                                                                        className={`flex items-center justify-center rounded ${
                                                                            density === "ultra" ? "h-3" : "h-3.5"
                                                                        } ${isThisMonth ? "bg-emerald-950/70 ring-1 ring-emerald-400/60" : ""}`}
                                                                    >
                                                                        {paid ? (
                                                                            <span className="w-3 h-3 rounded bg-emerald-400 text-slate-950 font-black flex items-center justify-center text-[8.5px] shadow-sm">
                                                                                ✓
                                                                            </span>
                                                                        ) : mNum < currentMonth ? (
                                                                            <span className="w-3 h-3 rounded bg-rose-950/90 border border-rose-500/80 text-rose-300 font-black flex items-center justify-center text-[8px]">
                                                                                ✕
                                                                            </span>
                                                                        ) : isThisMonth ? (
                                                                            <span className="w-3 h-3 rounded bg-amber-950/90 border border-amber-400 text-amber-300 font-black flex items-center justify-center text-[8.5px]">
                                                                                —
                                                                            </span>
                                                                        ) : (
                                                                            <span className="text-slate-500 font-black text-[9px]">
                                                                                ·
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>

                                                        {/* Arrears: Vivid High-Visibility Badge */}
                                                        <div className="w-12 sm:w-14 text-right font-mono pr-0.5 flex items-center justify-end flex-shrink-0 whitespace-nowrap">
                                                            {arrears > 0 ? (
                                                                <span className="text-rose-100 bg-rose-700 border border-rose-400 font-black text-[9.5px] px-1 py-0.2 rounded shadow-sm tracking-tight font-mono">
                                                                    {(arrears || 0).toLocaleString()}
                                                                </span>
                                                            ) : (
                                                                <span className="text-emerald-300 font-black text-[9px] bg-emerald-950/90 px-1 py-0.2 rounded border border-emerald-500/60 shadow-sm flex items-center gap-0.5">
                                                                    ✓ Clear
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Table Footer Bar with Status Notes (High Contrast for Elderly Viewers) */}
                    <footer className="bg-slate-900 border-t-2 border-slate-700/80 px-5 py-1.5 text-[11px] text-slate-200 flex items-center justify-between flex-shrink-0">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1.5 text-emerald-300 font-black">
                                <span className="w-3.5 h-3.5 rounded bg-emerald-400 text-slate-950 flex items-center justify-center text-[9px] font-black shadow-sm">
                                    ✓
                                </span>{" "}
                                Paid
                            </span>
                            <span className="flex items-center gap-1.5 text-rose-300 font-black">
                                <span className="w-3.5 h-3.5 rounded bg-rose-950 border border-rose-500 text-rose-300 flex items-center justify-center text-[9px] font-black">
                                    ✕
                                </span>{" "}
                                Unpaid Arrears
                            </span>
                            <span className="flex items-center gap-1.5 text-amber-300 font-black">
                                <span className="w-3.5 h-3.5 rounded bg-amber-950 border border-amber-400 text-amber-300 flex items-center justify-center text-[9px] font-black">
                                    —
                                </span>{" "}
                                Current Month ({MONTHS[currentMonth - 1]})
                            </span>
                            <span className="text-slate-300 font-semibold">
                                Active Year: <strong className="text-emerald-300 font-black">{selectedYear}</strong>
                            </span>
                            <span className="text-slate-300 hidden md:inline font-semibold">
                                Total Families: <strong className="text-white font-black">{filteredFamilies.length}</strong> / {sortedFamilies.length}
                            </span>
                        </div>

                        <div className="flex items-center gap-3 text-slate-300 font-semibold">
                            {layoutMode !== "matrix" && (
                                <span>Auto-Scroll: <strong className="text-emerald-300 font-black">{autoScroll ? "Active" : "Paused"}</strong></span>
                            )}
                            <span className="text-slate-600">•</span>
                            {layoutMode !== "matrix" && autoScroll ? (
                                <span>Auto-Refresh: <strong className="text-emerald-300 font-black">Top & Bottom Only</strong></span>
                            ) : (
                                <span>Auto-Refreshes in {refreshCountdown}s</span>
                            )}
                            <span className="text-slate-600">•</span>
                            <span>Updated: <strong className="text-white font-mono font-bold">{lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</strong></span>
                        </div>
                    </footer>
                </div>

                {/* ================================================ */}
                {/* RIGHT SIDE: 3 PORTRAIT ADVERTISEMENT SLOTS       */}
                {/* (Visible when showAds is enabled)                */}
                {/* ================================================ */}
                {showAds && (
                    <div className="w-[25%] bg-slate-900/90 flex flex-col p-3 space-y-3 overflow-y-auto no-scrollbar border-l border-slate-800 transition-all duration-300">
                        <div className="flex items-center justify-between pb-1 border-b border-slate-800">
                            <div className="flex items-center gap-1.5">
                                <Tv size={15} className="text-amber-400" />
                                <h2 className="text-xs font-black uppercase tracking-wider text-amber-300">
                                    Featured Sponsors & Ads
                                </h2>
                            </div>
                            <button
                                onClick={() => setShowAds(false)}
                                className="text-[10px] text-slate-400 hover:text-white uppercase font-bold"
                            >
                                Hide ✕
                            </button>
                        </div>

                        {/* Slot 1: Top Portrait Slot */}
                        <AdSlotCard
                            slotNumber={1}
                            adData={ads[1]}
                            defaultTitle="Support Masjid Maintenance"
                            defaultSponsor="Zaviyathul Khairiya Jumua'h Masjid"
                            defaultMessage="Pay your monthly family membership dues easily online with Card / Genie at zkjm.lk"
                            accentColor="emerald"
                        />

                        {/* Slot 2: Middle Portrait Slot */}
                        <AdSlotCard
                            slotNumber={2}
                            adData={ads[2]}
                            defaultTitle="Jummah Mubarak & Jama'ah Prayers"
                            defaultSponsor="Islamic Community Notices"
                            defaultMessage="Establish prayer on time. Join our daily 5-times Jama'ah and weekly Jummah lectures."
                            accentColor="blue"
                        />

                        {/* Slot 3: Bottom Portrait Slot */}
                        <AdSlotCard
                            slotNumber={3}
                            adData={ads[3]}
                            defaultTitle="Advertise Your Business Here"
                            defaultSponsor="ZKJM TV Signage Network"
                            defaultMessage="Reach 450+ families and daily congregation members on our 4K TV display. Contact mosque management."
                            accentColor="amber"
                        />
                    </div>
                )}
            </div>
        </div>
    );
}

// ==============================================
// Portrait Advertisement Card Component (Slot 1, 2, 3)
// ==============================================
function AdSlotCard({ slotNumber, adData, defaultTitle, defaultSponsor, defaultMessage, accentColor = "emerald" }) {
    const hasCustomAd = adData && adData.imageUrl && adData.active !== false;

    return (
        <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden shadow-lg relative flex flex-col min-h-[180px]">
            {/* Slot Label Badge */}
            <div className="absolute top-2 left-2 z-10 bg-slate-900/90 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border border-slate-700 backdrop-blur-sm text-slate-300 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Slot {slotNumber}
            </div>

            {hasCustomAd ? (
                // Display Custom Uploaded Portrait Advertisement
                <div className="relative w-full h-full flex-1 flex flex-col justify-end overflow-hidden group">
                    <img
                        src={adData.imageUrl}
                        alt={adData.title || `Slot ${slotNumber} Ad`}
                        className="absolute inset-0 w-full h-full object-cover object-center transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                    <div className="relative z-10 p-3 bg-slate-950/80 backdrop-blur-sm border-t border-slate-800/80">
                        {adData.sponsor && (
                            <div className="text-[10px] text-amber-300 font-black tracking-wider uppercase truncate">
                                {adData.sponsor}
                            </div>
                        )}
                        <div className="text-xs font-bold text-white leading-tight truncate">
                            {adData.title || `Advertisement Slot ${slotNumber}`}
                        </div>
                    </div>
                </div>
            ) : (
                // Display Mosque Announcement / Sponsor Placeholder
                <div className="w-full h-full flex-1 flex flex-col justify-between p-3.5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80">
                    <div className="pt-5">
                        <span className="text-[9px] font-extrabold uppercase tracking-widest text-emerald-400 block mb-1">
                            {defaultSponsor}
                        </span>
                        <h3 className="text-xs font-black text-white leading-snug">
                            {defaultTitle}
                        </h3>
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed font-medium my-2">
                        {defaultMessage}
                    </p>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[9px] text-slate-500 font-bold">
                        <span>ZKJM TV DISPLAY</span>
                        <span className="text-emerald-400">SLOT {slotNumber} AVAILABLE</span>
                    </div>
                </div>
            )}
        </div>
    );
}
