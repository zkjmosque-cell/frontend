export default function MonthSelector({ months, selected, onToggle }) {
    return (
        <div className="bg-white shadow rounded-xl p-4 md:p-6 mt-4">
            <h2 className="text-lg font-semibold mb-3">Select Months</h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {months.map((m) => (
                    <button
                        key={m.name}
                        onClick={() => !m.paid && onToggle(m.name)}
                        disabled={m.paid}
                        className={`
              p-3 rounded border text-sm md:text-base
              ${m.paid ? "bg-gray-300 cursor-not-allowed" : ""}
              ${selected.includes(m.name) ? "bg-green-600 text-white" : "bg-white"}
            `}
                    >
                        {m.name}
                        {m.paid && <div className="text-xs text-red-600">Paid</div>}
                    </button>
                ))}
            </div>
        </div>
    );
}