import React, { useEffect, useState } from "react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";
import { getApi } from "../../services/axioscall";
import { phycraticsApi } from "../../services/apiCall";
import { FiDownload } from "react-icons/fi";

export default function PhycraticsDashboard() {

    const [sentimentDistributionData, setSentimentDistributionData] = useState([]);
    const [chatAnalysisData, setChatAnalysisData] = useState([]);

    const user = (() => {
        try {
            return JSON.parse(sessionStorage.getItem("userData")) || {};
        } catch (e) {
            return {};
        }
    })();

    const fetchDashboardData = async () => {
        try {
            const [sentimentResponse, chatAnalysisResponse] = await Promise.all([
                getApi(phycraticsApi.sentimentChart),
                getApi(phycraticsApi.chatAnalysis)
            ]);

            const formattedSentimentData = [
                { name: "Happy", value: sentimentResponse.Happy, color: "#FF914D" },
                { name: "Mindful", value: sentimentResponse.Mindful, color: "#00C49F" },
                { name: "Sad", value: sentimentResponse.Sad, color: "#9B8AFB" },
                { name: "Hopeless", value: sentimentResponse.Hopeless, color: "#6B7280" },
            ];

            const formattedChatAnalysisData = [
                { name: "Daily", value: chatAnalysisResponse.daily, color: "#00C49F" },
                { name: "Weekly", value: chatAnalysisResponse.weekly, color: "#9B8AFB" },
                { name: "Monthly", value: chatAnalysisResponse.monthly, color: "#FF914D" },
            ];
            setSentimentDistributionData(formattedSentimentData);

            setChatAnalysisData(formattedChatAnalysisData);

        } catch (error) {
            console.error("Error fetching dashboard data:", error);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);


    // Bar chart data
    const appointmentsData = [
        { name: "Jan", sessions: 6 },
        { name: "Feb", sessions: 7 },
        { name: "Mar", sessions: 9 },
        { name: "Apr", sessions: 6 },
        { name: "May", sessions: 11 },
    ];

    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-white to-orange-50 min-h-screen">

            <div className="flex flex-col md:flex-row justify-between items-center w-full gap-4 mb-6">
                <div className="w-full justify-center items-center">
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <h3 className="text-2xl sm:text-3xl font-bold whitespace-nowrap text-center sm:text-left">
                            Overall <span className="text-purple-500">Analytics</span>
                        </h3>

                        <div className="flex items-center gap-3 font-semibold">
                            <button className="px-4 sm:px-6 py-2 rounded-xl bg-gray-100 text-sm sm:text-base">
                                Patient Overview Analytics
                            </button>
                            <button className="p-2 rounded-full bg-gray-100">
                                <FiDownload className="w-5 h-5 text-gray-600" />
                            </button>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-xl hover:shadow-md transition w-full sm:w-auto justify-center sm:justify-end">
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-purple-500 text-white font-bold">
                        {user?.username?.charAt(0).toUpperCase() ?? "U"}
                    </div>
                    <div className="flex flex-col text-center sm:text-right">
                        <h6 className="font-semibold text-gray-800">
                            {user?.username ?? " "}
                        </h6>
                        <h6 className="text-sm! text-gray-500 italic">
                            {user?.role ?? " "}
                        </h6>
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row flex-wrap gap-6 mb-6 justify-center">
                <div className="bg-white rounded-3xl shadow-md p-4 flex-1 min-w-[280px] max-w-[400px]">
                    <h6 className="text-lg mb-2 text-center">Sentiment Distribution</h6>
                    <ResponsiveContainer width="100%" height={260}>
                        <PieChart>
                            <Pie
                                data={sentimentDistributionData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={80}
                                label
                            >
                                {sentimentDistributionData?.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend
                                layout="horizontal"
                                verticalAlign="bottom"
                                align="center"
                            />
                        </PieChart>
                    </ResponsiveContainer>
                    <p className="text-xs text-gray-400 mt-2 text-center">
                        Breakdown of patients by their primary diagnosis.
                    </p>
                </div>

                <div className="bg-white rounded-3xl shadow-md p-4 flex-1 min-w-[280px] max-w-[400px]">
                    <h6 className="text-md font-semibold mb-2 text-center">
                        Average No. of Rants
                    </h6>
                    <ResponsiveContainer width="100%" height={260}>
                        <PieChart>
                            <Pie
                                data={chatAnalysisData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={80}
                                label
                            >
                                {chatAnalysisData?.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend
                                layout="horizontal"
                                verticalAlign="bottom"
                                align="center"
                            />
                        </PieChart>
                    </ResponsiveContainer>
                    <p className="text-xs text-gray-400 mt-2 text-center">
                        Distribution of patients across different subscription tiers.
                    </p>
                </div>
            </div>


            <div className="bg-white rounded-3xl shadow-md p-4 sm:p-6">
                <h6 className="text-center font-bold mb-4 text-sm sm:text-base">
                    Total Number of Appointments requested (Monthly)
                </h6>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={appointmentsData} barCategoryGap="30%">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar
                            dataKey="sessions"
                            fill="#9B8AFB"
                            radius={[10, 10, 0, 0]}
                            barSize={30}
                        />
                    </BarChart>
                </ResponsiveContainer>

                <p className="text-xs text-gray-400 mt-3 text-center">
                    Combined number of bot interaction sessions across all patients per
                    month.
                </p>
            </div>
        </div>

    );
}
