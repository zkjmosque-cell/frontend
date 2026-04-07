export default function Loader() {
    return (
        <div className="flex justify-center items-center h-64">
            <div className="flex flex-col items-center gap-4">

                {/* Running Dots Container */}
                <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce"></div>
                </div>

                {/* Text */}
                <p className="text-emerald-600 font-medium animate-pulse">
                    Loading...
                </p>
            </div>
        </div>
    );
}