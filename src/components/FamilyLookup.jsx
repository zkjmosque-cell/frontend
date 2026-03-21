import { useState } from "react";

export default function FamilyLookup({ onSelect }) {
    const [familyId, setFamilyId] = useState("");
    const [error, setError] = useState("");

    const handleSearch = () => {
        if (!familyId.trim()) {
            setError("Please enter NIC number");
            return;
        }

        setError("");

        const nic = familyId.trim().toUpperCase();

        onSelect(nic);

        // 🔥 CLEAR INPUT AFTER SEARCH
        setFamilyId("");
    };

    return (
        <div className="bg-white shadow rounded-xl p-4 md:p-6">
            <h2 className="text-lg font-semibold mb-3 text-slate-800">
                Enter NIC Number
            </h2>

            <form
                onSubmit={(e) => {
                    e.preventDefault(); // prevent page reload
                    handleSearch();
                }}
                className="flex flex-col md:flex-row gap-3"
            >
                <input
                    type="text"
                    placeholder="991911999V"
                    className="border p-2 rounded w-full bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
                    value={familyId}
                    onChange={(e) => setFamilyId(e.target.value.toUpperCase())}
                />

                <button
                    type="submit"
                    className="bg-green-700 text-white px-4 py-2 rounded w-full md:w-auto"
                >
                    Continue
                </button>
            </form>
            {
                error && <p className="text-red-500 mt-2">{error}</p>
            }
        </div>
    )
        ;
}
