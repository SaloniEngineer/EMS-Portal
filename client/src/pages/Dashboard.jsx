import { useContext, useEffect, useState } from "react";
import { MyContext } from "../MyContext.jsx";
import axios from "axios";

function Dashboard() {
    const { user } = useContext(MyContext);
    const [metrics, setMetrics] = useState({
        totalCount: 0,
        activeCount: 0,
        inactiveCount: 0,
        departmentsCount: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await axios.get("http://localhost:8080/api/dashboard/stats", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setMetrics(res.data);
            } catch (err) {
                console.error("Dashboard metrics fetch failed:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px] text-slate-500 w-full text-left">
                <p className="text-lg font-medium animate-pulse">Loading analytics dashboard...</p>
            </div>
        );
    }

    return (
        <div className="w-full text-left">
            <div className="mb-8 text-left">
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
                    Welcome Back, {user?.name || "User"}
                </h1>
                <p className="text-slate-500 mt-1 text-sm">
                    Here is a quick overview of your organization today.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 text-left">
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Employees</p>
                    <p className="text-4xl font-extrabold text-slate-900 mt-2">{metrics.totalCount}</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Staff</p>
                    <p className="text-4xl font-extrabold text-emerald-600 mt-2">{metrics.activeCount}</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Inactive Employees</p>
                    <p className="text-4xl font-extrabold text-red-500 mt-2">{metrics.inactiveCount}</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Departments</p>
                    <p className="text-4xl font-extrabold text-blue-600 mt-2">{metrics.departmentsCount}</p>
                </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 text-left shadow-xs">
                <h2 className="text-base font-bold text-slate-900 mb-4">System Direct Operations</h2>
                <div className="border border-dashed border-slate-200 rounded-lg p-8 text-center text-sm text-slate-500 bg-slate-50">
                    Use the navigation menu on the sidebar to jump directly into full Employee Directory lists or execute administrative tasks.
                </div>
            </div>
        </div>
    );
}

export default Dashboard;