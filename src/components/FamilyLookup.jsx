import { useState } from "react";

export default function FamilyLookup({ onSelect }) {
    const [familyId, setFamilyId] = useState("");
    const [error, setError] = useState("");

    const handleSearch = () => {
        if (!familyId.trim()) {
            setError("Please enter Family ID");
            return;
        }

        setError("");
        onSelect(familyId.trim().toUpperCase()); // send F001
    };

    return (
        <div className="bg-white shadow rounded-xl p-4 md:p-6">
            <h2 className="text-lg font-semibold mb-3 text-slate-800">
                Enter Family ID
            </h2>
            <div className="flex flex-col md:flex-row gap-3">
                <input
                    type="text"
                    placeholder="e.g. 100"
                    className="border p-2 rounded w-full"
                    value={familyId}
                    onChange={(e) => setFamilyId(e.target.value)}
                />

                <button
                    onClick={handleSearch}
                    className="bg-green-700 text-white px-4 py-2 rounded w-full md:w-auto"
                >
                    Continue
                </button>
            </div>

            {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>
    );
}