import React, { useEffect, useMemo, useState } from "react";
import AnalyticsSection from "./Users";
import { useLocation, useNavigate } from "react-router";
import { getApi, getApiBlob, postApi } from "../../services/axioscall";
import { phycraticsApi } from "../../services/apiCall";
import Modal from "../../components/modal/modal";
import { FiCheckCircle } from "react-icons/fi";
import { AiOutlineClockCircle } from "react-icons/ai";
import { BsBarChartLine } from "react-icons/bs";
import { MdOutlineMedicalServices } from "react-icons/md";
import { BiCalendarCheck } from "react-icons/bi";
import { FaFilePdf } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { toast } from "react-toastify";

const COLORS = ["#8b5cf6", "#f97316", "#10b981", "#3b82f6"];

export default function PhycraticsOverview() {
    const [showSummary, setShowSummary] = useState(false);
    const [chatSummary, setChatSummary] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuggestActionModal, setShowSuggestActionModal] = useState(false);
    const [selectedActions, setSelectedActions] = useState([]);
    const [showNudgeModal, setShowNudgeModal] = useState(false);
    const [customAction, setCustomAction] = useState("");
    const [btnLoading, setBtnLoading] = useState(false);


    const location = useLocation();
    const patient = location.state;
    const navigate = useNavigate()

    const formatDate = (isoDate) => {
        if (!isoDate) return "N/A";

        const date = new Date(isoDate);
        const day = date.getDate();
        const month = date.toLocaleString("en-US", { month: "short" });
        const year = date.getFullYear();

        return `${day} ${month} ${year}`;
    };

    const formattedDate = formatDate(patient.lastActivity);

    useEffect(() => {
        const fetchChatSummary = async () => {
            setIsLoading(true);
            try {
                const response = await getApi(
                    `${phycraticsApi.chatSummary}?userId=${patient.userId}`
                );
                const data = response || [];
                setChatSummary(data);
                setIsLoading(false);
            } catch (error) {
                console.error("Error fetching chat summary:", error);
                setIsLoading(false);
            }
        };

        fetchChatSummary();
    }, [patient.userId]);

    const keywordColors = useMemo(() => {
        if (!chatSummary?.keywords) return [];
        return chatSummary.keywords.map(() => {
            const color = COLORS[Math.floor(Math.random() * COLORS.length)];
            return color;
        });
    }, [chatSummary?.keywords]);

    const toggleAction = (id) => {
        setSelectedActions((prev) =>
            prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
        );
    };

    const handleDownload = async () => {
        try {
            const blob = await getApiBlob(
                `${phycraticsApi.downloadPatientData}?userId=${patient.userId}`,
                { responseType: 'blob' }
            );

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;

            link.download = `Patient_Report_${patient.userId}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error downloading PDF:", error);
        }
    };

    const handleSendNudge = async () => {
        try {
            setBtnLoading(true);
            const response = await postApi(
                `${phycraticsApi.sentNudges}/${patient.userId}`
            );
            setShowNudgeModal(false);
            toast.success(response?.message);
            setBtnLoading(false);
        }
        catch (error) {
            console.error("Error sending nudge:", error);
            toast.error(error?.response?.data?.error);
            setBtnLoading(false);
        }
    };


    const handleSuggestActions = async () => {
        if (selectedActions.length === 0 && !customAction.trim()) {
            toast.warning("Please select or enter a follow-up action.");
            return;
        }

        try {
            setBtnLoading(true);
            const selectedActionLabels = actions
                .filter((a) => selectedActions.includes(a.id))
                .map((a) => a.label);

            const payload = {
                userid: patient.userId,
                actions: selectedActionLabels,
                customAction: customAction || null,
            };

            const response = await postApi(phycraticsApi.sendFollowupMail, payload);
            toast.success(response?.message || "Follow-up suggestion sent!");

            setShowSuggestActionModal(false);
            setSelectedActions([]);
            setCustomAction("");
            setBtnLoading(false);
        } catch (error) {
            console.error("Error sending follow-up:", error);
            toast.error(error?.response?.data?.error || "Failed to send suggestion");
            setBtnLoading(false);
        }
    };


    const actions = [
        {
            id: "action1",
            label: "Schedule next therapy session",
            icon: <FiCheckCircle className="text-teal-500 w-5 h-5" />,
        },
        {
            id: "action2",
            label: "Review exercise routine",
            icon: <AiOutlineClockCircle className="text-indigo-500 w-5 h-5" />,
        },
        {
            id: "action3",
            label: "Monitor progress and update notes",
            icon: <BsBarChartLine className="text-yellow-500 w-5 h-5" />,
        },
        {
            id: "action4",
            label: "Recommend diagnostic review",
            icon: <MdOutlineMedicalServices className="text-pink-500 w-5 h-5" />,
        },
        {
            id: "action5",
            label: "Follow up in 1 week",
            icon: <BiCalendarCheck className="text-green-500 w-5 h-5" />,
        },
    ];


    return (
        <>
            {isLoading ? (
                <div className="flex justify-center items-center h-screen">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                </div>
            ) : (
                <>
                    <i onClick={() => navigate('/psychiatrist/dashboard')} className="ri-arrow-left-line cursor-pointer text-teal-500 text-lg hover:text-teal-800" > Back </i>
                    <div className="p-4 sm:p-6 space-y-6">
                        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">

                            <div className="flex items-center gap-2">
                                <i className="ri-home-4-line text-gray-600 text-xl" />
                                <h3 className="text-lg font-semibold">Overview</h3>
                            </div>

                            <div className="text-center text-lg sm:text-xl font-semibold text-gray-700">
                                <span>{patient.name} {" "}</span>
                                <span className="text-[#4F39F6]">Dashboard</span>
                            </div>

                            {/* <i className="ri-pencil-line cursor-pointer hover:text-blue-500" />
                            <i className="ri-delete-bin-line cursor-pointer hover:text-red-500" /> */}
                            <span
                                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-gray-200 shadow-sm
                              text-gray-700 font-medium cursor-pointer transition-all duration-200
                                  "
                                onClick={handleDownload}
                                title="Download PDF"
                            >
                                <FiDownload className="w-4 h-4 text-green-500 transition-transform duration-200 group-hover:-translate-y-0.5" />
                                <FaFilePdf className="w-5 h-5 text-red-600 transition-transform duration-200 group-hover:scale-110" />
                                <span className="ml-1 text-sm hidden sm:inline">Download Summary</span>
                            </span>

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white shadow-sm rounded-2xl p-6 space-y-3">
                                <div className="flex items-center gap-2 text-red-500">
                                    <span className="px-2 py-1 bg-red-100 rounded-full">
                                        <i className="ri-user-3-line" />
                                    </span>
                                    <h6 className="font-semibold text-gray-700">Patient Profile</h6>
                                </div>
                                <p><span className="font-semibold">Name:</span> {patient.name}</p>
                                <p><span className="font-semibold">Age:</span> {patient.age}</p>
                                <p><span className="font-semibold">Gender:</span> {patient.gender}</p>
                                <p><span className="font-semibold">Occupation:</span> {patient.occupation} N/A</p>
                            </div>

                            <div className="bg-teal-500 text-white shadow-sm rounded-2xl p-6 flex flex-col items-center justify-center text-center">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="px-2 py-1 bg-teal-100 rounded-full">
                                        <i className="ri-user-smile-line text-teal-500" />
                                    </span>
                                    <h4 className="font-semibold">Current Diagnosis</h4>
                                </div>
                                <p className="text-lg sm:text-xl font-bold">{patient.diagnosis}</p>
                                <p className="text-sm mt-2 opacity-90">
                                    {new Date(patient.lastActivity).toLocaleString("en-IN", {
                                        year: "numeric",
                                        month: "short",
                                        day: "2-digit",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </p>
                            </div>

                            <div className="bg-white shadow-sm rounded-2xl p-6 space-y-4">
                                <div className="flex items-center gap-2">
                                    <span className="px-2 py-1 bg-red-100 rounded-full text-red-500">
                                        <i className="ri-calendar-line text-xl" />
                                    </span>
                                    <h4 className="font-semibold text-gray-800">Last Rant Session</h4>
                                </div>
                                <div className="flex items-end gap-2">
                                    <span className="text-4xl font-bold text-gray-900">
                                        {formattedDate.split(" ")[0]}
                                    </span>
                                    <div className="flex flex-col leading-tight text-gray-700">
                                        <span className="text-sm font-medium">{formattedDate.split(" ")[1]}</span>
                                        <span className="text-sm">{formattedDate.split(" ")[2]}</span>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Summary of recent rants available below.
                                </p>
                                <button onClick={() => setShowNudgeModal(true)} className="w-full bg-[#4F39F6] text-white px-4 py-2 rounded-lg! font-medium transition">
                                    Nudge the Patient to Rant
                                </button>
                            </div>
                        </div>
                        {chatSummary && (
                            <div className="bg-white rounded-2xl shadow-sm p-4 w-full">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
                                    <h2 className="text-gray-800 text-lg! font-semibold">
                                        Ranted on{" "}
                                        {chatSummary.latestTimestamp
                                            ? (() => {
                                                const d = new Date(chatSummary.latestTimestamp);
                                                const day = String(d.getDate()).padStart(2, "0");
                                                const month = String(d.getMonth() + 1).padStart(2, "0");
                                                const year = d.getFullYear();
                                                return `${day}-${month}-${year}`;
                                            })()
                                            : ""}
                                    </h2>

                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-medium text-gray-700">
                                            {chatSummary.stage || "N/A"}
                                        </span>
                                        <i className="ri-arrow-down-line text-base bg-gray-100 px-3 py-1 rounded-lg" />
                                    </div>
                                </div>
                                <p className="text-gray-700 mb-3 text-sm sm:text-base">
                                    {chatSummary.title || "No title available"}
                                </p>

                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-4">
                                    <div className="flex flex-wrap gap-2">
                                        {(chatSummary.keywords || []).map((tag, i) => {
                                            const color = keywordColors[i];
                                            return (
                                                <span
                                                    key={i}
                                                    className="px-3 py-1 text-sm rounded-lg font-medium"
                                                    style={{
                                                        backgroundColor: `${color}30`,
                                                        color: `${color}E6`,
                                                    }}
                                                >
                                                    {tag}
                                                </span>
                                            );
                                        })}
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <button
                                            onClick={() => setShowSummary(!showSummary)}
                                            className="bg-[#4F39F6] text-white text-sm font-medium px-4 py-2 rounded-lg! flex items-center justify-center gap-2"
                                        >
                                            {showSummary ? (
                                                <>
                                                    <span>Hide Enhanced Summary</span>
                                                    <i className="ri-arrow-up-s-line font-semibold text-lg" />
                                                </>
                                            ) : (
                                                <>
                                                    <span>Show Enhanced Summary</span>
                                                    <i className="ri-arrow-down-s-line text-lg font-semibold" />
                                                </>
                                            )}
                                        </button>

                                        <button
                                            onClick={() => setShowSuggestActionModal(true)}
                                            className="bg-teal-500 text-white text-sm font-medium px-4 py-2 cursor-pointer rounded-lg!">
                                            Suggest Follow-up Actions
                                        </button>
                                    </div>
                                </div>

                                {/* Summary */}
                                {showSummary && (
                                    <div className="border border-purple-200 rounded-xl p-4 text-gray-700 text-sm leading-relaxed">
                                        {chatSummary.summary || "No summary available"}
                                    </div>
                                )}
                            </div>

                        )}
                        <div>
                            {patient && (
                                <AnalyticsSection patient={patient} />

                            )}
                        </div>
                    </div>
                </>
            )}
            {showNudgeModal && (
                <Modal
                    title="Nudge the Patient to Express Themselves"
                    isOpen={showNudgeModal}
                    saveLabel="Send Nudge"
                    cancelLabel="Cancel"
                    isBtnLoading={btnLoading}
                    onClose={() => setShowNudgeModal(false)}
                    onSave={() => {
                        handleSendNudge();
                        
                    }}
                >
                    <div className="space-y-4">
                        <p className="text-gray-700 text-sm">
                            You're about to send a gentle reminder encouraging the patient to share their thoughts in the app. This nudge is designed to promote openness and emotional expression.
                        </p>

                        <div className="bg-gray-100 p-4 rounded-md border border-gray-200">
                            <strong className="text-gray-800">Nudge Preview:</strong>
                            <p className="mt-2 text-gray-600 text-sm">
                                Hi there, just checking in! If something’s been on your mind lately, we’re here for you. When you’re ready, feel free to share your thoughts — we’re listening.
                            </p>
                        </div>
                    </div>
                </Modal>
            )}

            {showSuggestActionModal && (
                <Modal
                    title="Suggest Follow-up Actions"
                    isOpen={showSuggestActionModal}
                    saveLabel="Suggest"
                    isBtnLoading={btnLoading}
                    onSave={() => handleSuggestActions()}
                    onClose={() => setShowSuggestActionModal(false)}
                >
                    <div className="">
                        <p className="text-sm text-gray-600">
                            Choose or suggest next steps for this patient based on recent progress:
                        </p>

                        <ul className=" rounded-xl p-2">
                            {actions.map((action) => (
                                <li
                                    key={action.id}
                                    className="flex items-center gap-3 mt-2 bg-teal-50 rounded-lg p-2 transition cursor-pointer"
                                >
                                    <input
                                        id={action.id}
                                        type="checkbox"
                                        className="checkbox checkbox-primary flex-shrink-0"
                                        checked={selectedActions.includes(action.id)}
                                        onChange={() => toggleAction(action.id)}
                                    />
                                    <label
                                        htmlFor={action.id}
                                        className="text-sm flex items-center gap-2 cursor-pointer w-full"
                                    >
                                        {action.icon}
                                        <span className="flex-1">{action.label}</span>
                                    </label>
                                </li>
                            ))}
                        </ul>

                        <div>
                            <label htmlFor="customAction" className="block text-sm font-medium text-gray-700 mb-1">
                                Custom suggestion
                            </label>
                            <textarea
                                id="customAction"
                                rows={2}
                                value={customAction}
                                onChange={(e) => setCustomAction(e.target.value)}
                                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-teal-400 transition"
                                placeholder="Type your suggestion..."
                            />

                        </div>
                    </div>
                </Modal>

            )}
        </>
    );
}
