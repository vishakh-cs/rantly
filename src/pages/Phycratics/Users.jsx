import { useEffect, useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Legend,
    CartesianGrid,
    Area,
    AreaChart,
    BarChart,
    Bar,
} from "recharts";
import { phycraticsApi } from "../../services/apiCall";
import { getApi, postApi } from "../../services/axioscall";
import Modal from "../../components/modal/modal";
import { toast } from "react-toastify";

export default function AnalyticsSection({ patient }) {
    const [sentimentData, setSentimentData] = useState([]);
    const [emotionKeywords, setEmotionKeywords] = useState([]);
    const [monthlyChatSessions, setMonthlyChatSessions] = useState([]);
    const [isAddPatientModalOpen, setIsAddPatientModalOpen] = useState(false);
    const [patientData, setPatientData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
    });

    const user = (() => {
        try {
            return JSON.parse(sessionStorage.getItem("userData")) || {};
        } catch (e) {
            return {};
        }
    })();

    const handleChange = (e) => {
        const { id, value } = e.target;
        setPatientData((prev) => ({ ...prev, [id]: value }));
    };

    const handleAddPatient = async () => {
        try {
            const data = {
                username: patientData?.name,
                email: patientData?.email,
                password: patientData?.password,
                phone: patientData?.phone
            }
            const resposne = await postApi(`${phycraticsApi.addPatient}`, data);
            if (resposne.status) {
                setIsAddPatientModalOpen(false);
                toast.success(resposne.message);
                setPatientData({ name: "", email: "", phone: "", password: "" });
            }
        } catch (error) {
            toast.error(error?.response?.data?.error ?? "Something went wrong");
            setIsAddPatientModalOpen(false);
            setPatientData({ name: "", email: "", phone: "", password: "" });
        }
    }


    const COLORS = ["#8b5cf6", "#f97316", "#10b981", "#3b82f6"];

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [sentimentRes, emotionRes, monthlyChatRes] = await Promise.all([
                    getApi(`${phycraticsApi.sentimentTrend}?user_id=${patient.userId}`),
                    getApi(`${phycraticsApi.emotionKeywords}?user_id=${patient.userId}`),
                    getApi(`${phycraticsApi.monthlyChatSessions}?user_id=${patient.userId}`)
                ]);

                const sentimentMap = {
                    Hopeless: -2,
                    Sad: -1,
                    Neutral: 0,
                    Happy: 1,
                    Mindful: 2,
                };

                const transformedSentiments = (sentimentRes.trend || []).map((item) => ({
                    date: new Date(item.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                    }),
                    sentiment: sentimentMap[item.sentiment] ?? 0,
                }));

                setSentimentData(transformedSentiments);
                const transformedKeywords = (emotionRes?.keywords || []).map((item) => ({
                    name: item.emotion,
                    value: item.count,
                }));

                setEmotionKeywords(transformedKeywords);

                setMonthlyChatSessions(monthlyChatRes?.monthly_sessions || []);


            } catch (error) {
                console.error("Error fetching sentiment, emotion & session data:", error);
            }
        };

        if (patient?.userId) {
            fetchData();
        }
    }, [patient]);

    return (
        <div className='space-y-4'>

            <div className="mt-3">
                <span className="flex gap-2 items-center mt-3">
                    <i className="ri-bar-chart-line" />
                    <h5 className="text-lg">Analytics</h5>
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 flex flex-col h-[350px] sm:h-[420px]">
                        <h6 className="font-medium mb-4 text-center text-base sm:text-lg">
                            Sentiment Trend Over Time
                        </h6>

                        <div className="flex-1 w-full">
                            <ResponsiveContainer width="100%" height="95%">
                                <LineChart data={sentimentData}>
                                    <defs>
                                        <linearGradient id="sentimentGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                                            <stop offset="50%" stopColor="#ffffff" stopOpacity={0} />
                                            <stop offset="100%" stopColor="#ef4444" stopOpacity={0.4} />
                                        </linearGradient>
                                    </defs>

                                    <XAxis
                                        dataKey="date"
                                        tick={{ fontSize: 10, fill: "#4B5563" }}
                                        angle={-35}
                                        textAnchor="end"
                                        interval={0}
                                        height={50}
                                    />
                                    <YAxis
                                        ticks={[-2, -1, 0, 1, 2]}
                                        domain={[-2, 2]}
                                        tick={{ fontSize: 10, fill: "#4B5563" }}
                                        tickFormatter={(val) => {
                                            switch (val) {
                                                case -2: return "Hopeless";
                                                case -1: return "Sad";
                                                case 0: return "Neutral";
                                                case 1: return "Happy";
                                                case 2: return "Mindful";
                                                default: return "";
                                            }
                                        }}
                                    />
                                    <Tooltip
                                        formatter={(value) => {
                                            if (value === 0) return "Neutral";
                                            if (value === 1) return "Happy";
                                            if (value === 2) return "Mindful";
                                            if (value === -1) return "Sad";
                                            if (value === -2) return "Hopeless";
                                            return value;
                                        }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="sentiment"
                                        stroke="#6366f1"
                                        strokeWidth={2.5}
                                        dot={{ fill: "#6366f1", strokeWidth: 2, r: 4 }}
                                        activeDot={{ r: 6 }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="sentiment"
                                        stroke="none"
                                        fill="url(#sentimentGradient)"
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        <p className="text-center text-xs sm:text-sm text-gray-500 mt-2">
                            Sentiment analysis from bot conversations
                        </p>
                    </div>

                    {/* Emotion Keywords */}
                    <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 flex flex-col h-[350px] sm:h-[420px]">
                        <h6 className="font-medium mb-4 text-center text-base sm:text-lg">
                            Top Keywords in Conversation
                        </h6>

                        <div className="flex-1 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={emotionKeywords}
                                    margin={{ top: 20, right: 20, left: 10, bottom: 5 }}
                                    barCategoryGap="20%"
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                                    <YAxis tick={{ fontSize: 12 }} />
                                    <Tooltip />
                                    <Legend wrapperStyle={{ fontSize: "12px" }} />
                                    <Bar
                                        dataKey="value"
                                        fill="#3b82f6"
                                        radius={[6, 6, 0, 0]}
                                        barSize={30}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

            </div>

            <div className="w-full h-96 bg-white rounded-2xl shadow-sm p-6">
                <h6 className="text-xl font-semibold text-center mb-4">
                    Ranting Frequency (Monthly)
                </h6>
                <ResponsiveContainer width="100%" height="100%" className={"p-5"}>
                    <AreaChart data={monthlyChatSessions}>
                        <defs>
                            <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#00c6a9" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#00c6a9" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Area
                            type="monotone"
                            dataKey="sessions"
                            stroke="#00c6a9"
                            fill="url(#colorSessions)"
                            dot={{ r: 5, stroke: "#00c6a9", strokeWidth: 2, fill: "#fff" }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="bg-indigo-600 text-white rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-md">
                <div className="text-start md:text-left w-full md:w-auto">
                    <h6 className="text-xl font-semibold">
                        Suggest Rantly to New Patients?
                    </h6>
                    <p className="text-sm text-indigo-100 mt-1">
                        Quickly add new patients so they get nudged to rant.
                    </p>
                </div>

                <button onClick={() => setIsAddPatientModalOpen(true)} className="w-full md:w-auto flex items-center justify-center gap-2 bg-white text-indigo-600 font-medium px-5 py-2 rounded-full! shadow hover:bg-indigo-50 transition">
                    <span className="text-lg">+</span>
                    Add New Patient
                </button>
            </div>
            {isAddPatientModalOpen && (
                <Modal
                    title="Add New Patient"
                    isOpen={isAddPatientModalOpen}
                    saveLabel="Add Patient"
                    cancelLabel="Cancel"
                    onClose={() => setIsAddPatientModalOpen(false)}
                    onSave={() => {
                        handleAddPatient();
                        setIsAddPatientModalOpen(false);
                    }}
                >
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleAddPatient();
                            setIsAddPatientModalOpen(false);
                        }}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-1 gap-6">
                            {/* Name */}
                            <div className="flex flex-col">
                                <label htmlFor="name" className="text-sm font-semibold text-gray-700 mb-2">
                                    Full Name
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    value={patientData.name}
                                    onChange={handleChange}
                                    placeholder="Enter full name"
                                    required
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl 
            bg-white shadow-sm placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            transition-all duration-200"
                                />
                            </div>

                            {/* Email */}
                            <div className="flex flex-col">
                                <label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-2">
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={patientData.email}
                                    onChange={handleChange}
                                    placeholder="example@email.com"
                                    required
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl 
            bg-white shadow-sm placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            transition-all duration-200"
                                />
                            </div>

                            {/* Phone */}
                            <div className="flex flex-col">
                                <label htmlFor="phone" className="text-sm font-semibold text-gray-700 mb-2">
                                    Phone Number
                                </label>
                                <input
                                    id="phone"
                                    type="tel"
                                    value={patientData.phone}
                                    onChange={handleChange}
                                    placeholder="+91 98765 43210"
                                    required
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl 
            bg-white shadow-sm placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            transition-all duration-200"
                                />
                            </div>

                            {/* Password */}
                            <div className="flex flex-col">
                                <label htmlFor="password" className="text-sm font-semibold text-gray-700 mb-2">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    type="password"
                                    value={patientData.password}
                                    onChange={handleChange}
                                    placeholder="Enter password"
                                    required
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl 
            bg-white shadow-sm placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            transition-all duration-200"
                                />
                            </div>
                        </div>

                        <p className="text-xs text-gray-500 text-center">
                            Ensure all patient details are correct before submitting.
                        </p>
                    </form>
                </Modal>
            )}

        </div>
    );
}
