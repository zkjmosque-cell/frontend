import { useEffect, useState } from "react";
import API from "../services/api";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";
import Loader from "../components/Loader";

/* ===========================
   Generate Colors
=========================== */
const generateColors = (count) => {
    const colors = [];
    for (let i = 0; i < count; i++) {
        const hue = Math.floor((360 / count) * i);
        colors.push(`hsl(${hue}, 70%, 50%)`);
    }
    return colors;
};

/* ===========================
   Donut Card Component
=========================== */
function DonutCard({ title, data = [] }) {

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 640);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);

        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    /* SORT DATA */
    const sortedData = [...data].sort((a, b) => b.count - a.count);

    const total = sortedData.reduce((sum, item) => sum + item.count, 0);

    /* ALL categories in chart */
    const formattedChartData = sortedData.map(item => ({
        name: item._id || "N/A",
        value: item.count
    }));

    const chartColors = generateColors(formattedChartData.length);

    return (
        <div className="bg-white p-5 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 space-y-4">

            <h2 className="text-lg font-bold text-center text-gray-800">
                {title}
            </h2>

            {/* Chart */}
            <div className="h-[320px] sm:h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={formattedChartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={isMobile ? 45 : 60}
                            outerRadius={isMobile ? 85 : 120}
                            dataKey="value"
                            labelLine={false}
                        >
                            {formattedChartData.map((entry, index) => (
                                <Cell key={index} fill={chartColors[index]} />
                            ))}
                        </Pie>

                        <Tooltip />

                        {/* Legend removed */}
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* ALL categories list */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">

                {sortedData.map((item, index) => {

                    const percent = ((item.count / total) * 100).toFixed(1);

                    return (
                        <div
                            key={index}
                            className="flex items-center justify-between text-sm py-2 px-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition"
                        >
                            {/* Left */}
                            <div className="flex items-center gap-2 min-w-0">

                                <span
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: chartColors[index] }}
                                />

                                <span className="truncate">
                                    {item._id || "N/A"}
                                </span>
                            </div>

                            {/* Right */}
                            <span className="font-semibold">
                                {item.count}
                                <span className="text-gray-500 ml-1">
                                    ({percent}%)
                                </span>
                            </span>
                        </div>
                    );
                })}

                {/* Total */}
                <div className="col-span-1 sm:col-span-2 flex justify-between font-bold pt-2 border-t mt-2">
                    <span>Total</span>
                    <span>{total}</span>
                </div>

            </div>

        </div>
    );
}

/* ===========================
   Main Stats Page
=========================== */
export default function Stats() {

    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await API.get("/families/public/stats");
                setStats(res.data);
            } catch (err) {
                console.error("Stats error:", err);
            }
        };
        fetchStats();
    }, []);

    if (!stats) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <Loader/>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white p-6 space-y-8">

            <h1 className="text-3xl font-bold text-center">
                Complete Population Statistics
            </h1>

            {/* Total */}
            <div
                className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-400 p-6 rounded-2xl shadow text-center text-black">
                <div className="text-lg">Total People</div>
                <div className="text-3xl font-bold">
                    {stats.totalPeople}
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                <DonutCard title="Age Categories (Demographics)" data={stats.ageCategories || []}/>
                <DonutCard title="Gender" data={stats.gender}/>
                <DonutCard title="Occupation" data={stats.occupation}/>
                <DonutCard title="Education Level" data={stats.education}/>
                <DonutCard title="Marital Status" data={stats.marital}/>
                <DonutCard title="Disability" data={stats.disability}/>

            </div>

        </div>
    );
}