import { useEffect, useState, useMemo, useCallback } from "react";
import API from "../services/api";
import { Phone, ShieldCheck, AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";

const months = [
    "Jan","Feb","Mar","Apr",
    "May","Jun","Jul","Aug",
    "Sep","Oct","Nov","Dec"
];

export default function PublicMonthGrid({ familyId, onSummaryLoaded }) {

    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;

    const [selectedYear, setSelectedYear] = useState(currentYear);
    const [paidMonths, setPaidMonths] = useState([]);
    const [selectedMonths, setSelectedMonths] = useState([]);
    const [summary, setSummary] = useState(null);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [paying, setPaying] = useState(false);
    const [notFound, setNotFound] = useState(false);
    const [payError, setPayError] = useState("");

    // ================================
    // FETCH DATA
    // ================================
    const fetchData = useCallback(async () => {
        try {
            setNotFound(false);
            setPayError("");

            const res = await API.get(`/public/summary/${familyId}/${selectedYear}`);
            const data = res.data || {};

            setSummary(data);

            if (data.phone) {
                setPhoneNumber(data.phone);
            }

            if (onSummaryLoaded) {
                onSummaryLoaded(data);
            }

            const formatted = (data.paidMonths || []).map(m => ({
                month: Number(m),
                year: selectedYear
            }));

            setPaidMonths(formatted);

        } catch (error) {
            console.error("Fetch error:", error);

            if (error.response?.status === 404) {
                setNotFound(true);
                setSummary(null);
                setPaidMonths([]);

                if (onSummaryLoaded) {
                    onSummaryLoaded(null);
                }
            }
        }
    }, [familyId, selectedYear, onSummaryLoaded]);

    useEffect(() => {
        if (familyId) {
            fetchData();
        }
    }, [familyId, selectedYear, fetchData]);

    // ================================
    // HELPERS
    // ================================
    const paidSet = useMemo(
        () => new Set(paidMonths.map(p => Number(p.month))),
        [paidMonths]
    );

    const isPaid = (m) => paidSet.has(m);

    const isFuture = (month) =>
        selectedYear === currentYear && month > currentMonth;

    const safeAmount = Number(summary?.monthlyAmount) || 0;

    const toggleMonth = (month) => {
        if (isPaid(month)) return;

        setSelectedMonths(prev =>
            prev.includes(month)
                ? prev.filter(m => m !== month)
                : [...prev, month].sort((a, b) => a - b)
        );
    };

    const total = selectedMonths.length * safeAmount;

    // ================================
    // HANDLE DIALOG GENIE IPG PAYMENT
    // ================================
    const handlePayment = async () => {
        setPayError("");

        if (selectedMonths.length === 0) {
            setPayError("Please select at least one unpaid month to proceed.");
            return;
        }

        const cleanPhone = phoneNumber.replace(/\D/g, "");
        if (!cleanPhone || cleanPhone.length < 9) {
            setPayError("Please enter a valid mobile number (e.g. 077XXXXXXX) to receive your SMS receipt.");
            return;
        }

        try {
            setPaying(true);

            const res = await API.post("/dialog-ipg/initiate", {
                nic: familyId,
                months: selectedMonths,
                year: selectedYear,
                phone: phoneNumber.trim()
            });

            const { orderId, transactionId, paymentUrl } = res.data;

            if (!paymentUrl) {
                throw new Error("Unable to obtain secure payment URL from Dialog Genie. Please try again.");
            }

            // Store order details in both localStorage and sessionStorage for cross-tab retrieval
            const orderPayload = JSON.stringify({
                orderId,
                transactionId,
                familyId,
                headName: summary?.headName,
                months: selectedMonths,
                year: selectedYear,
                amount: total,
                phone: phoneNumber.trim()
            });
            localStorage.setItem("zkjm_pending_order", orderPayload);
            sessionStorage.setItem("zkjm_pending_order", orderPayload);

            // Redirect user to the Dialog Genie hosted payment checkout page
            window.location.href = paymentUrl;

        } catch (error) {
            console.error("Payment initiation error:", error);
            const msg = error.response?.data?.message || error.message || "Failed to initiate online payment";
            setPayError(msg);
            setPaying(false);
        }
    };

    // ================================
    // UI
    // ================================
    return (
        <div className="space-y-8 font-sans">

            {/* SUMMARY */}
            {summary && (
                <div
                    className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-100 p-6 rounded-[2rem] shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h3 className="text-red-800 font-bold text-lg">Outstanding Balance</h3>
                            <p className="text-red-600/70 text-xs uppercase tracking-wider">
                                Total arrears across all years
                            </p>
                        </div>

                        <p className="text-3xl font-black text-red-600">
                            Rs. {summary.totalArrearsAllYears?.toLocaleString() || 0}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-red-200/50 text-sm">
                        <div>
                            <p className="text-red-800/60">Unpaid Months</p>
                            <p className="text-red-900 font-bold text-lg">
                                {summary.totalUnpaidMonthsAllYears || 0}
                            </p>
                        </div>

                        <div>
                            <p className="text-red-800/60">Last Payment</p>
                            <p className="text-red-900 font-bold text-lg">
                                {summary?.lastPaidMonth
                                    ? `${months[summary.lastPaidMonth - 1]} ${summary.lastPaidYear}`
                                    : "None"}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* YEAR SELECT */}
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
                <h2 className="font-extrabold text-slate-700">
                    Year {selectedYear}
                </h2>

                <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(Number(e.target.value))}
                    className="bg-white ring-1 ring-slate-200 px-4 py-2 rounded-xl font-bold text-emerald-700"
                >
                    {[...Array(7)].map((_, i) => {
                        const y = currentYear - 5 + i;
                        return <option key={y} value={y}>{y}</option>;
                    })}
                </select>
            </div>

            {/* MONTH GRID */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {months.map((m, i) => {
                    const monthNumber = i + 1;
                    const paid = isPaid(monthNumber);
                    const selected = selectedMonths.includes(monthNumber);
                    const future = isFuture(monthNumber);

                    return (
                        <button
                            key={m}
                            onClick={() => toggleMonth(monthNumber)}
                            className={`p-5 rounded-2xl text-center transition
                                ${paid
                                ? "bg-emerald-500 text-white"
                                : selected
                                    ? "bg-emerald-600 text-white scale-105 shadow-md"
                                    : future
                                        ? "bg-blue-50 border border-blue-200 text-blue-600 hover:bg-blue-100"
                                        : "bg-white border hover:bg-emerald-50"}
                            `}
                        >
                            <div className="font-bold uppercase">{m}</div>
                            {paid && <div className="text-xs mt-1">Paid ✔</div>}
                            {selected && <div className="text-xs mt-1 font-semibold">Selected ✓</div>}
                            {future && <div className="text-xs mt-1">Future</div>}
                        </button>
                    );
                })}
            </div>

            {/* SMS RECEIPT MOBILE NUMBER INPUT */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-2 text-slate-800 font-bold text-sm">
                    <Phone size={16} className="text-emerald-600" />
                    <span>Mobile Phone Number for SMS Receipt</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <input
                            type="tel"
                            placeholder="e.g. 0771234567"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                    </div>
                </div>
                <p className="text-slate-500 text-xs mt-2 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                    Official SMS receipt will be sent to this phone immediately after your payment is completed.
                </p>
            </div>

            {/* ERROR BANNER */}
            {payError && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm flex items-start gap-2.5">
                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                    <div>
                        <p className="font-bold">Payment Error</p>
                        <p className="text-xs mt-0.5">{payError}</p>
                    </div>
                </div>
            )}

            {/* FOOTER & PAY BUTTON */}
            <div className="bg-slate-900 rounded-[2rem] p-4 sm:p-6 text-white flex flex-col sm:flex-row justify-between items-center gap-4">

                {/* LEFT (PRICE) */}
                <div className="text-center sm:text-left">
                    <p className="text-[10px] sm:text-xs text-slate-400">
                        {selectedMonths.length} Months Selected
                    </p>

                    <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-emerald-400 leading-tight">
                        <span className="text-xs sm:text-sm mr-1">Rs.</span>
                        {total.toLocaleString()}
                    </p>
                </div>

                {/* BUTTON */}
                {/*<button*/}
                {/*    onClick={handlePayment}*/}
                {/*    disabled={selectedMonths.length === 0 || paying}*/}
                {/*    className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base md:text-lg disabled:bg-slate-700 disabled:text-slate-400 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30"*/}
                {/*>*/}
                {/*    {paying ? (*/}
                {/*        <>*/}
                {/*            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>*/}
                {/*            <span>Connecting to Dialog Genie...</span>*/}
                {/*        </>*/}
                {/*    ) : (*/}
                {/*        <>*/}
                {/*            <span>Proceed to Online Payment</span>*/}
                {/*            <ArrowRight size={18} />*/}
                {/*        </>*/}
                {/*    )}*/}
                {/*</button>*/}

            </div>
        </div>
    );
}
