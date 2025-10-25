import { useEffect, useRef, useState } from "react";
import {
    FiMessageSquare,
    FiBell,
    FiLogOut,
    FiUser,
    FiChevronLeft,
    FiChevronRight,
    FiSearch,
} from "react-icons/fi";
import "./style.css";
import { MdGraphicEq } from "react-icons/md";
import logo from "../../assets/images/logo_for_white_bg.png";
import { getApi, postApi } from "../../services/axioscall";
import { phycraticsApi } from "../../services/apiCall";
import { useLocation, useNavigate } from "react-router";
import Modal from "../modal/modal";
import { toast } from "react-toastify";

export default function Sidebar({ isCollapsed, setIsCollapsed }) {
    const navigate = useNavigate();
    const [userData, setUserData] = useState([]);
    const [userLoading, setUserLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [showSuggestActionModal, setShowSuggestActionModal] = useState(false);
    const [btnLoading, setBtnLoading] = useState(false);


    const location = useLocation();

    const user = (() => {
        try {
            return JSON.parse(sessionStorage.getItem("userData")) || {};
        } catch (e) {
            return {};
        }
    })();

    const containerRef = useRef(null);
    const limit = 3;

    const truncateText = (text, maxLength) => {
        if (text.length > maxLength) {
            return text.substring(0, maxLength) + "...";
        }
        return text;
    };

    const fetchUserData = async (pageNumber = 1, isNewSearch = false) => {
        try {
            setUserLoading(true);

            const userData = JSON.parse(sessionStorage.getItem("userData"));
            const userId = userData?.userid;
            if (!userId) return console.warn("User ID not found in sessionStorage");

            const queryParams = new URLSearchParams({
                page: pageNumber.toString(),
                limit: limit.toString(),
                ...(searchTerm ? { search: searchTerm } : {}),
            });

            const response = await getApi(
                `${phycraticsApi.userDisorderStatus}?${queryParams.toString()}`
            );

            const formattedResponse =
                response?.patients?.map((patient) => ({
                    name: patient.profile?.username ?? truncateText(patient.userId, 10),
                    diagnosis: patient.disorder || "",
                    status: patient.status || "",
                    lastActivity: patient.lastActivity || "N/A",
                    age: patient.profile?.age ?? "N/A",
                    gender: patient.profile?.gender ?? "N/A",
                    userId: patient.userId,
                })) || [];

            setUserData((prev) =>
                isNewSearch ? formattedResponse : [...prev, ...formattedResponse]
            );

            setHasMore(formattedResponse.length === limit);
        } catch (error) {
            console.error("Error fetching user disorder status:", error);
        } finally {
            setUserLoading(false);
        }
    };

    useEffect(() => {
        const debounceTimer = setTimeout(() => {
            setPage(1);
            fetchUserData(1, true);
        }, 500);
        return () => clearTimeout(debounceTimer);
    }, [searchTerm]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || !hasMore || userLoading) return;

        const handleScroll = () => {
            if (
                container.scrollTop + container.clientHeight >=
                container.scrollHeight - 10
            ) {
                setPage((prev) => prev + 1);
            }
        };

        container.addEventListener("scroll", handleScroll);
        return () => container.removeEventListener("scroll", handleScroll);
    }, [hasMore, userLoading]);

    useEffect(() => {
        if (page > 1) fetchUserData(page);
    }, [page]);


    const handleSendNudge = async () => {
        setBtnLoading(true);
        try {
            const response = await postApi(
                `${phycraticsApi.bulkNudgeSend}`
            );
            setShowNudgeModal(false);
            setShowSuggestActionModal(false);
            setBtnLoading(false);
            toast.success(response?.message);
        }
        catch (error) {
            console.error("Error sending nudge:", error);
            toast.error(error?.response?.data?.error);
            setShowSuggestActionModal(false);
            setBtnLoading(false);
        }
    };

    const currentUserId = location.state?.userId;

    return (
        <div className='image-wrapper h-screen shadow-lg flex flex-col overflow-hidden transition-all duration-300 bg-cover bg-center'>
            <div className='flex w-full items-center justify-between px-4 py-6 bg-white/40 backdrop-blur-sm'>
                {isCollapsed ? (
                    <img src={logo} alt='Logo' className='w-8 h-8 object-contain' />
                ) : (
                    <img src={logo} alt='Logo' className='w-24 h-auto object-contain' />
                )}

                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className='p-2 rounded-lg hover:bg-gray-100 transition'
                >
                    {isCollapsed ? (
                        <FiChevronRight size={20} />
                    ) : (
                        <FiChevronLeft className='text-gray-600' size={20} />
                    )}
                </button>
            </div>
            <div className='flex-1 flex flex-col overflow-hidden'>
                <nav className='px-6'>
                    <button className='bar-btn-wrapper w-full flex items-center gap-3 px-4 py-3 bg-teal-500 text-white font-medium shadow-md mb-3 transition hover:bg-teal-600'>
                        <MdGraphicEq />
                        {!isCollapsed && "All Patients Analytics"}
                    </button>
                    <div className='flex flex-col gap-2 text-gray-700'>
                        <button onClick={() => setShowSuggestActionModal(true)} className='flex items-center gap-3 px-4 py-2 hover:bg-white/30 rounded-lg transition'>
                            <FiMessageSquare className='text-gray-600' />
                            {!isCollapsed && "Nudge Patient"}
                        </button>
                        {/* <button className="flex items-center gap-3 px-4 py-2 hover:bg-white/30 rounded-lg transition">
                            <FiSettings className="text-gray-600" />
                            {!isCollapsed && "Settings"}
                        </button> */}
                    </div>
                </nav>

                {!isCollapsed && (
                    <div className='mt-6 px-4 flex-1 '>
                        <h6 className='text-gray-500 mb-3'>MY PATIENTS</h6>
                        <div className='flex flex-col gap-2 bg-white px-2 rounded-xl'>
                            <div className='flex items-center bg-gray-50  rounded-full border border-gray-200 mt-2'>
                                <FiSearch className='text-teal-500 text-lg mx-2' />
                                <input
                                    type='text'
                                    placeholder='Search...'
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className='flex-1 bg-transparent focus:outline-none text-sm py-2 placeholder-gray-400'
                                />
                            </div>
                            <div
                                ref={containerRef}
                                className='max-h-[40vh] overflow-y-auto space-y-3 pr-2 pb-6 custom-scroll'
                            >
                                {userData.length === 0 && !userLoading && (
                                    <p className='text-center text-gray-500 py-4'>
                                        No users found
                                    </p>
                                )}

                                {userData.map((patient, idx) => {
                                    const isCurrentUser = patient.userId === currentUserId;
                                    return (
                                        <div
                                            key={idx}
                                            onClick={() =>
                                                navigate("/psychiatrist/overview/" + patient.userId, {
                                                    state: patient,
                                                    replace: true,
                                                })
                                            }
                                            className={`p-2 rounded-2xl flex flex-col cursor-pointer transition-all duration-200 
                                               ${isCurrentUser
                                                    ? "bg-teal-500 text-white"
                                                    : "bg-[#FEF6ED] text-gray-800"
                                                } `}
                                        >
                                            <div className='flex items-center gap-3'>
                                                <div className='w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 bg-white'>
                                                    <FiUser className='text-2xl text-gray-700' />
                                                </div>
                                                <div>
                                                    <p
                                                        className={`font-semibold ${isCurrentUser ? "text-white" : "text-gray-800"
                                                            }`}
                                                    >
                                                        {patient.name}
                                                    </p>
                                                    <p
                                                        className={`text-sm leading-snug ${isCurrentUser ? "text-white/90" : "text-gray-600"
                                                            }`}
                                                    >
                                                        {patient.diagnosis}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className='flex justify-end'>
                                                <span
                                                    className={`text-xs px-4 py-1 rounded-full mb-1 font-medium
                                                           ${patient.status.toLowerCase() ===
                                                            "active"
                                                            ? "bg-white text-teal-500"
                                                            : "bg-red-100 text-red-500"
                                                        }`}
                                                >
                                                    {patient.status}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}

                                {userLoading && (
                                    <div className='flex items-center justify-center py-3'>
                                        <div className='animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-teal-500'></div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className='px-4 py-3  bg-white/30 backdrop-blur-sm'>
                <div className='flex flex-col items-start text-gray-700 gap-2'>
                    <button onClick={() => navigate("/psychiatrist/notifications")} className='flex items-center gap-3 px-4 py-2 hover:bg-white/30 rounded-lg transition w-full text-left'>
                        <FiBell className='text-gray-600' />
                        {!isCollapsed && "Notifications"}
                    </button>
                    <button
                        className='flex items-center gap-3 px-4 py-2 hover:bg-white/30 rounded-lg transition w-full text-left'
                        onClick={() => {
                            sessionStorage.clear();
                            navigate("/login", { replace: true });
                        }}
                    >
                        <FiLogOut className='text-gray-600' />
                        {!isCollapsed && "Logout"}
                    </button>
                </div>
            </div>
            {showSuggestActionModal && (
                <Modal
                    title="Confirm Nudge to Patient"
                    isOpen={showSuggestActionModal}
                    saveLabel="Send Nudge"
                    cancelLabel="Cancel"
                    onClose={() => setShowSuggestActionModal(false)}
                    isBtnLoading={btnLoading}
                    onSave={() => {
                        handleSendNudge();
                    }}
                >
                    <div className="confirm-content">
                        <p>Are you sure you want to send nudge to all patient?</p>

                        <div
                            style={{
                                border: "1px solid #ddd",
                                padding: "12px 16px",
                                borderRadius: "8px",
                                background: "#f9f9f9",
                                marginTop: "12px",
                            }}
                        >
                            <strong>Nudge Preview:</strong>
                            <p style={{ marginTop: '8px', color: '#555' }}>
                                Hi there, just checking in!
                                We've noticed you haven’t shared anything in a while. If there's something on your mind — big or small — we're here and ready to listen.
                                Taking a moment to express your thoughts can really help you feel lighter and more in control. When you're ready, feel free to rant.
                            </p>
                        </div>
                    </div>
                </Modal>
            )}
        </div >
    );
}
