import { useEffect, useState, useMemo, useCallback } from "react";
import API from "../services/api";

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
    const [paying, setPaying] = useState(false);
    const [notFound, setNotFound] = useState(false);

    // ================================
    // FETCH DATA
    // ================================
    const fetchData = useCallback(async () => {
        try {
            setNotFound(false);

            const res = await API.get(`/public/summary/${familyId}/${selectedYear}`);

            const data = res.data || {};

            setSummary(data);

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

                // 🔥 ADD THIS LINE (MOST IMPORTANT)
                if (onSummaryLoaded) {
                    onSummaryLoaded(null);
                }
            }
        }
    }, [familyId, selectedYear]);

    useEffect(() => {
        const interval = setInterval(() => {
            if (window.payhere) {
                window.payhere.onCompleted = function (orderId) {
                    console.log("Payment completed:", orderId);
                    window.location.href = "/success";
                };

                window.payhere.onDismissed = function () {
                    console.log("Payment dismissed");
                };

                window.payhere.onError = function (error) {
                    console.log("Error:", error);
                };

                clearInterval(interval);
            }
        }, 500);

        return () => clearInterval(interval);
    }, []);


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
    // HANDLE PAYMENT
    // ================================
    const handlePayment = async () => {

        console.log("TEST VERSION 2"); // 👈 ADD HERE

        if (selectedMonths.length === 0) return;


        console.log("BASE URL:", API.defaults.baseURL);
        console.log("FULL URL:", API.defaults.baseURL + "/payments/initiate");

        try {
            setPaying(true);

            const res = await API.post(
                "https://mjm-backend-buvj.onrender.com/api/payments/initiate",
                {
                    familyId,
                    months: selectedMonths,
                    year: selectedYear
                }
            );

            const { paymentId, amount, merchantId, hash } = res.data;

            if (!window.payhere) {
                alert("Payment system not loaded. Refresh page.");
                return;
            }

            const payment = {
                sandbox: true,
                merchant_id: merchantId,
                return_url: "https://mjmk.lk/success",
                cancel_url: "https://mjmk.lk/payment",
                notify_url: "https://mjm-backend-buvj.onrender.com/api/payments/notify",

                order_id: paymentId,
                items: `Mosque Payment (${selectedMonths.join(",")})`,
                currency: "LKR",
                amount: amount,
                hash: hash,

                first_name: summary?.headName || "User",
                last_name: "",
                email: "user@email.com",
                phone: "0771234567",
                address: "Sri Lanka",
                city: "Colombo",
                country: "Sri Lanka",

                custom_1: familyId,
                custom_2: JSON.stringify({
                    months: selectedMonths,
                    year: selectedYear
                })
            };

            window.payhere.startPayment(payment);

        } catch (error) {
            console.error("Payment error:", error);
            alert("Payment initiation failed");
        } finally {
            setPaying(false);
        }
    };

    // ================================
    // UI
    // ================================
    return (
        <div className="space-y-8">



            {/*/!* SUMMARY *!/*/}
            {/*{summary && (*/}
            {/*    <div*/}
            {/*        className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-100 p-6 rounded-[2rem] shadow-sm">*/}
            {/*        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">*/}
            {/*            <div>*/}
            {/*                <h3 className="text-red-800 font-bold text-lg">Outstanding Balance</h3>*/}
            {/*                <p className="text-red-600/70 text-xs uppercase tracking-wider">*/}
            {/*                    Total arrears across all years*/}
            {/*                </p>*/}
            {/*            </div>*/}

            {/*            <p className="text-3xl font-black text-red-600">*/}
            {/*                Rs. {summary.totalArrearsAllYears?.toLocaleString() || 0}*/}
            {/*            </p>*/}
            {/*        </div>*/}

            {/*        <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-red-200/50 text-sm">*/}
            {/*            <div>*/}
            {/*                <p className="text-red-800/60">Unpaid Months</p>*/}
            {/*                <p className="text-red-900 font-bold text-lg">*/}
            {/*                    {summary.totalUnpaidMonthsAllYears || 0}*/}
            {/*                </p>*/}
            {/*            </div>*/}

            {/*            <div>*/}
            {/*                <p className="text-red-800/60">Last Payment</p>*/}
            {/*                <p className="text-red-900 font-bold text-lg">*/}
            {/*                    {summary?.lastPaidMonth*/}
            {/*                        ? `${months[summary.lastPaidMonth - 1]} ${summary.lastPaidYear}`*/}
            {/*                        : "None"}*/}
            {/*                </p>*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*)}*/}

            {/*/!* YEAR SELECT *!/*/}
            {/*<div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">*/}
            {/*    <h2 className="font-extrabold text-slate-700">*/}
            {/*        Year {selectedYear}*/}
            {/*    </h2>*/}

            {/*    <select*/}
            {/*        value={selectedYear}*/}
            {/*        onChange={(e) => setSelectedYear(Number(e.target.value))}*/}
            {/*        className="bg-white ring-1 ring-slate-200 px-4 py-2 rounded-xl font-bold text-emerald-700"*/}
            {/*    >*/}
            {/*        {[...Array(7)].map((_, i) => {*/}
            {/*            const y = currentYear - 5 + i;*/}
            {/*            return <option key={y} value={y}>{y}</option>;*/}
            {/*        })}*/}
            {/*    </select>*/}
            {/*</div>*/}

            {/*/!* MONTH GRID *!/*/}
            {/*<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">*/}
            {/*    {months.map((m, i) => {*/}
            {/*        const monthNumber = i + 1;*/}
            {/*        const paid = isPaid(monthNumber);*/}
            {/*        const selected = selectedMonths.includes(monthNumber);*/}
            {/*        const future = isFuture(monthNumber);*/}

            {/*        return (*/}
            {/*            <button*/}
            {/*                key={m}*/}
            {/*                onClick={() => toggleMonth(monthNumber)}*/}
            {/*                className={`p-5 rounded-2xl text-center transition*/}
            {/*                    ${paid*/}
            {/*                    ? "bg-emerald-500 text-white"*/}
            {/*                    : selected*/}
            {/*                        ? "bg-emerald-600 text-white scale-105"*/}
            {/*                        : future*/}
            {/*                            ? "bg-blue-50 border border-blue-200 text-blue-600 hover:bg-blue-100"*/}
            {/*                            : "bg-white border hover:bg-emerald-50"}*/}
            {/*                `}*/}
            {/*            >*/}
            {/*                <div className="font-bold uppercase">{m}</div>*/}
            {/*                {paid && <div className="text-xs mt-1">Paid ✔</div>}*/}
            {/*                {selected && <div className="text-xs mt-1">Selected</div>}*/}
            {/*                {future && <div className="text-xs mt-1">Future</div>}*/}
            {/*            </button>*/}
            {/*        );*/}
            {/*    })}*/}
            {/*</div>*/}

            {/*/!* FOOTER *!/*/}
            {/*<div*/}
            {/*    className="bg-slate-900 rounded-[2rem] p-4 sm:p-6 text-white flex flex-col sm:flex-row justify-between items-center gap-4">*/}

            {/*    /!* LEFT (PRICE) *!/*/}
            {/*    <div className="text-center sm:text-left">*/}
            {/*        <p className="text-[10px] sm:text-xs text-slate-400">*/}
            {/*            {selectedMonths.length} Months*/}
            {/*        </p>*/}

            {/*        <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-emerald-400 leading-tight">*/}
            {/*            <span className="text-xs sm:text-sm mr-1">Rs.</span>*/}
            {/*            {total.toLocaleString()}*/}
            {/*        </p>*/}
            {/*    </div>*/}

            {/*    /!* BUTTON *!/*/}
            {/*    <button*/}
            {/*        onClick={handlePayment}*/}
            {/*        disabled={selectedMonths.length === 0 || paying}*/}
            {/*        className="w-full sm:w-auto bg-emerald-500 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base md:text-lg disabled:bg-slate-600 transition-all hover:scale-105 active:scale-95"*/}
            {/*    >*/}
            {/*        {paying ? "Processing..." : "Confirm & Pay"}*/}
            {/*    </button>*/}

            {/*</div>*/}
        </div>
    );

}