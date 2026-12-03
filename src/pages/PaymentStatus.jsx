import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import {
    CheckCircle2,
    XCircle,
    AlertCircle,
    Download,
    Printer,
    ArrowRight,
    RefreshCw,
    ShieldCheck,
    MessageSquare,
    Calendar,
    User,
    CreditCard,
    Building2,
    Check
} from "lucide-react";
import { motion } from "framer-motion";

const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

export default function PaymentStatus() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const orderIdParam = searchParams.get("orderId") || searchParams.get("localId") || searchParams.get("ref");
    const txnIdParam = searchParams.get("transactionId") || searchParams.get("extId") || searchParams.get("txnId");

    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState("CHECKING"); // CHECKING, CONFIRMED, FAILED, CANCELLED, PENDING
    const [payment, setPayment] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [downloadingPDF, setDownloadingPDF] = useState(false);
    const [copied, setCopied] = useState(false);
    const [manualRef, setManualRef] = useState("");

    const checkStatus = useCallback(async (retryCount = 0) => {
        try {
            setLoading(true);
            setErrorMessage("");

            // Determine identifier: query param or local / session storage
            let identifier = orderIdParam || txnIdParam;
            if (!identifier) {
                const storedOrder = sessionStorage.getItem("zkjm_pending_order") ||
                                    localStorage.getItem("zkjm_pending_order") ||
                                    localStorage.getItem("zkjm_latest_confirmed_order");
                if (storedOrder) {
                    try {
                        const parsed = JSON.parse(storedOrder);
                        identifier = parsed.orderId || parsed.transactionId;
                    } catch (e) {
                        console.error("Failed to parse stored order:", e);
                    }
                }
            }

            if (!identifier) {
                setStatus("NOT_FOUND");
                setErrorMessage("No payment reference found. Please check your transaction link or search by Reference ID below.");
                setLoading(false);
                return;
            }

            const queryStr = txnIdParam ? `?transactionId=${encodeURIComponent(txnIdParam)}` : "";
            const res = await API.get(`/dialog-ipg/verify/${encodeURIComponent(identifier)}${queryStr}`);
            const data = res.data || {};

            if (data.status === "CONFIRMED" || data.status === "AUTHORIZED") {
                setStatus("CONFIRMED");
                setPayment(data.payment);
                if (data.payment) {
                    localStorage.setItem("zkjm_latest_confirmed_order", JSON.stringify({
                        orderId: data.payment.orderId,
                        transactionId: data.payment.transactionId
                    }));
                }
                sessionStorage.removeItem("zkjm_pending_order");
                localStorage.removeItem("zkjm_pending_order");
            } else if (data.status === "FAILED" || data.status === "CANCELLED") {
                setStatus(data.status);
                setPayment(data.payment);
                setErrorMessage(data.message || `Payment was ${data.status.toLowerCase()}.`);
            } else {
                // If pending and have retries left, retry after 2.5 seconds (Genie webhook/status lag)
                if (retryCount < 2) {
                    setTimeout(() => {
                        checkStatus(retryCount + 1);
                    }, 2500);
                    return;
                }
                setStatus("PENDING");
                setPayment(data.payment);
            }
        } catch (err) {
            console.error("Payment status verification error:", err);
            const msg = err.response?.data?.message || err.message || "Failed to verify payment status";
            setErrorMessage(msg);
            setStatus("ERROR");
        } finally {
            setLoading(false);
        }
    }, [orderIdParam, txnIdParam]);

    useEffect(() => {
        checkStatus();
    }, [checkStatus]);

    // Handle PDF Download
    const handleDownloadPDF = async () => {
        if (!payment) return;
        try {
            setDownloadingPDF(true);
            const identifier = payment.receiptNo || payment.orderId || payment._id;
            const pdfUrl = `${API.defaults.baseURL}/dialog-ipg/receipt/${encodeURIComponent(identifier)}/pdf`;

            // Trigger file download via blob
            const res = await API.get(`/dialog-ipg/receipt/${encodeURIComponent(identifier)}/pdf`, {
                responseType: "blob"
            });

            const blob = new Blob([res.data], { type: "application/pdf" });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `ZKJM_Receipt_${payment.receiptNo || payment.orderId}.pdf`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.error("PDF download failed, falling back to direct link:", err);
            const identifier = payment.receiptNo || payment.orderId || payment._id;
            window.open(`${API.defaults.baseURL}/dialog-ipg/receipt/${encodeURIComponent(identifier)}/pdf`, "_blank");
        } finally {
            setDownloadingPDF(false);
        }
    };

    // Handle Print
    const handlePrint = () => {
        window.print();
    };

    // Copy Receipt No
    const handleCopyReceipt = () => {
        if (!payment?.receiptNo) return;
        navigator.clipboard.writeText(payment.receiptNo);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Format paid months text
    const formatPaidMonths = () => {
        if (!payment?.months || payment.months.length === 0) return "N/A";
        const sorted = [...payment.months].sort((a, b) => a - b);
        return sorted.map((m) => `${monthNames[m - 1]} ${payment.year}`).join(", ");
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] pt-24 pb-20 px-4 sm:px-6 font-sans">
            <div className="max-w-2xl mx-auto">

                {/* --- LOADING STATE --- */}
                {loading && (
                    <div className="bg-white rounded-3xl p-10 shadow-xl border border-slate-100 text-center space-y-6">
                        <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">Verifying Your Payment...</h2>
                            <p className="text-slate-500 text-sm mt-1">
                                Securely confirming transaction status with Dialog Genie IPG. Please wait.
                            </p>
                        </div>
                    </div>
                )}

                {/* --- SUCCESS STATE --- */}
                {!loading && status === "CONFIRMED" && payment && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-6"
                    >
                        {/* Header Banner */}
                        <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden text-center">
                            <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>

                            {/* Bismillah */}
                            <p className="text-emerald-300 text-xs font-semibold tracking-widest uppercase mb-3">
                                بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                            </p>

                            {/* Success Icon */}
                            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 border border-emerald-400/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                                <CheckCircle2 size={44} className="stroke-[2.5]" />
                            </div>

                            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
                                Payment Successful!
                            </h1>
                            <p className="text-emerald-100 text-sm sm:text-base max-w-md mx-auto">
                                Jazakallah Khair. Your mosque monthly contribution has been successfully completed and recorded in the Mosque treasury.
                            </p>

                            {/* Amount Badge */}
                            <div className="mt-6 inline-block bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20">
                                <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">Amount Paid</p>
                                <p className="text-3xl font-black text-white">
                                    Rs. {Number(payment.amount || 0).toLocaleString()} <span className="text-xs font-normal text-emerald-300">LKR</span>
                                </p>
                            </div>
                        </div>

                        {/* SMS Confirmation Notice */}
                        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
                            <div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl shrink-0 mt-0.5">
                                <MessageSquare size={20} />
                            </div>
                            <div className="text-sm">
                                <p className="font-bold text-emerald-900">
                                    Official SMS Receipt Dispatched
                                </p>
                                <p className="text-emerald-700 text-xs mt-0.5">
                                    A confirmation receipt SMS has been sent to{" "}
                                    <span className="font-semibold text-emerald-900">{payment.phone}</span> via Notify.lk.
                                </p>
                            </div>
                        </div>

                        {/* Receipt Details Card */}
                        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 space-y-6">
                            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                <div>
                                    <span className="text-[10px] font-black tracking-widest uppercase text-emerald-700 block">
                                        Zaviyathul Khairiya Jumua'h Masjid
                                    </span>
                                    <h3 className="text-lg font-bold text-slate-800">
                                        Contribution Details
                                    </h3>
                                </div>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
                                    <ShieldCheck size={14} /> Verified Paid
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Receipt Number</p>
                                    <div className="flex items-center justify-between mt-1">
                                        <p className="font-mono font-bold text-slate-800 text-base">
                                            {payment.receiptNo || "Processing..."}
                                        </p>
                                        <button
                                            onClick={handleCopyReceipt}
                                            className="text-emerald-600 hover:text-emerald-800 text-xs font-semibold flex items-center gap-1 p-1"
                                            title="Copy receipt number"
                                        >
                                            {copied ? <Check size={14} /> : "Copy"}
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Transaction Ref</p>
                                    <p className="font-mono font-semibold text-slate-700 text-xs mt-1 truncate" title={payment.orderId}>
                                        {payment.orderId || "N/A"}
                                    </p>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Contributor / Head</p>
                                    <p className="font-bold text-slate-800 mt-1">
                                        {payment.headTitle ? payment.headTitle + " " : ""}{payment.headName || "Community Member"}
                                    </p>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Family ID & NIC</p>
                                    <p className="font-semibold text-slate-700 mt-1">
                                        {payment.familyId} {payment.nic ? `• ${payment.nic}` : ""}
                                    </p>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 sm:col-span-2">
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Contribution Months</p>
                                    <p className="font-bold text-emerald-700 text-base mt-1">
                                        {formatPaidMonths()}
                                    </p>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Date & Time</p>
                                    <p className="text-slate-700 text-xs mt-1">
                                        {payment.paymentDate ? new Date(payment.paymentDate).toLocaleString("en-GB") : new Date().toLocaleString("en-GB")}
                                    </p>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Payment Gateway</p>
                                    <p className="text-slate-700 text-xs mt-1 font-medium">
                                        Dialog Genie IPG (Dialog Pay Business)
                                    </p>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                                <button
                                    onClick={handleDownloadPDF}
                                    disabled={downloadingPDF}
                                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-700/20 active:scale-95 disabled:bg-slate-400"
                                >
                                    <Download size={18} />
                                    {downloadingPDF ? "Generating PDF..." : "Download PDF Receipt"}
                                </button>

                                <button
                                    onClick={handlePrint}
                                    className="sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 py-3.5 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 transition-colors active:scale-95"
                                >
                                    <Printer size={18} /> Print
                                </button>
                            </div>
                        </div>

                        {/* Navigation Footer */}
                        <div className="flex justify-between items-center text-sm px-2">
                            <Link to="/payment" className="text-emerald-700 font-bold hover:underline flex items-center gap-1">
                                ← Make Another Contribution
                            </Link>
                            <Link to="/" className="text-slate-500 hover:text-slate-800 font-medium">
                                Home
                            </Link>
                        </div>
                    </motion.div>
                )}

                {/* --- PENDING STATE --- */}
                {!loading && status === "PENDING" && (
                    <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100 text-center space-y-6">
                        <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto">
                            <AlertCircle size={36} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">Payment Pending Confirmation</h2>
                            <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">
                                We are waiting for final confirmation from Dialog Genie. If you already completed the payment, please click below to refresh the status.
                            </p>
                        </div>

                        {payment && (
                            <div className="bg-slate-50 p-4 rounded-2xl max-w-md mx-auto text-left text-sm space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Reference:</span>
                                    <span className="font-mono font-bold text-slate-800">{payment.orderId}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Amount:</span>
                                    <span className="font-bold text-slate-800">Rs. {Number(payment.amount || 0).toLocaleString()}</span>
                                </div>
                            </div>
                        )}

                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button
                                onClick={() => checkStatus(0)}
                                className="bg-emerald-600 hover:bg-emerald-500 text-white py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2"
                            >
                                <RefreshCw size={16} /> Check Status Again
                            </button>
                            <Link
                                to="/payment"
                                className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 px-6 rounded-xl font-bold"
                            >
                                Return to Payments
                            </Link>
                        </div>
                    </div>
                )}

                {/* --- FAILED / CANCELLED / ERROR STATE --- */}
                {!loading && (status === "FAILED" || status === "CANCELLED" || status === "ERROR" || status === "NOT_FOUND") && (
                    <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100 text-center space-y-6">
                        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
                            <XCircle size={36} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">
                                {status === "CANCELLED" ? "Payment Cancelled" : "Payment Not Completed"}
                            </h2>
                            <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">
                                {errorMessage || "The payment transaction could not be completed or was cancelled."}
                            </p>
                        </div>

                        {/* Search Receipt Manually */}
                        <div className="max-w-md mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left">
                            <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                Search Receipt by Reference or Transaction ID
                            </label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="e.g. ZKJM-179321... or 6ae23..."
                                    value={manualRef}
                                    onChange={(e) => setManualRef(e.target.value.trim())}
                                    className="flex-1 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono focus:ring-2 focus:ring-emerald-500 outline-none"
                                />
                                <button
                                    onClick={() => {
                                        if (manualRef) {
                                            navigate(`/payment-status?orderId=${encodeURIComponent(manualRef)}`);
                                        }
                                    }}
                                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition"
                                >
                                    Lookup
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                            <Link
                                to="/payment"
                                className="bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-8 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20"
                            >
                                Try Payment Again <ArrowRight size={18} />
                            </Link>
                            <Link
                                to="/"
                                className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-3.5 px-8 rounded-2xl font-bold"
                            >
                                Return to Home
                            </Link>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
