import React, { useState, useEffect } from "react";
import { postApi } from "../../services/axioscall";
import { phycraticsApi } from "../../services/apiCall";

export default function Notification() {
    const [search, setSearch] = useState("");
    const [showUnread, setShowUnread] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [markingAsRead, setMarkingAsRead] = useState({});
    const [markingAllAsRead, setMarkingAllAsRead] = useState(false);

    const user = (() => {
        try {
            return JSON.parse(sessionStorage.getItem("userData")) || {};
        } catch (e) {
            return {};
        }
    })();

    const fetchNotification = async () => {
        try {
            setLoading(true);
            setError(null);

            if (!user?.userid) throw new Error("Missing user id");

            const payload = { physio_id: user.userid };
            const res = await postApi(phycraticsApi.notification, payload);

            const root = res?.data ?? res;

            const list =
                root?.users ??
                root?.data?.users ??
                root?.data?.notifications ??
                root?.notifications ??
                root?.data ??
                root?.records ??
                [];

            const transformedNotifications = Array.isArray(list)
                ? list.map((item, index) => ({
                    id: item.userid || index,
                    username: item.username || "Unknown User",
                    lastChat: item.lastChat || "No messages",
                    daysAgo: item.daysAgo || 0,
                    isRead: item.isRead ?? false,
                    color: getColorForUser(item.username || index),
                }))
                : [];

            setNotifications(transformedNotifications);
        } catch (error) {
            console.error("fetchNotification error:", error);
            setError(error.message || "Failed to fetch notifications");
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (userId) => {
        try {
            setMarkingAsRead((prev) => ({ ...prev, [userId]: true }));

            const payload = {
                physio_id: user.userid,
                user_id: userId,
                is_read: true,
                mark_all_read: false,
            };

            await postApi(phycraticsApi.notification, payload);

            setNotifications((prevNotifications) =>
                prevNotifications.map((notif) =>
                    notif.id === userId ? { ...notif, isRead: true } : notif
                )
            );
        } catch (error) {
            console.error("Error marking notification as read:", error);
        } finally {
            setMarkingAsRead((prev) => {
                const newState = { ...prev };
                delete newState[userId];
                return newState;
            });
        }
    };


    const markAllAsRead = async () => {
        try {
            setMarkingAllAsRead(true);

            const payload = {
                physio_id: user.userid,
                user_id: null,
                is_read: true,
                mark_all_read: true,
            };

            await postApi(phycraticsApi.notification, payload);
            setNotifications((prevNotifications) =>
                prevNotifications.map((notif) => ({ ...notif, isRead: true }))
            );
        } catch (error) {
            console.error("Error marking all notifications as read:", error);
        } finally {
            setMarkingAllAsRead(false);
        }
    };


    const handleUnreadToggle = async () => {
        setShowUnread((prev) => !prev);
    };


    const handleNotificationClick = async (notification) => {
        if (!notification.isRead && !markingAsRead[notification.id]) {
            await markAsRead(notification.id);
        }
    };

    const getColorForUser = (username) => {
        const colors = [
            "bg-blue-500",
            "bg-green-500",
            "bg-purple-500",
            "bg-pink-500",
            "bg-indigo-500",
            "bg-yellow-500",
            "bg-red-500",
            "bg-teal-500",
        ];

        if (typeof username === "string") {
            const index = username.charCodeAt(0) % colors.length;
            return colors[index];
        }
        return colors[0];
    };


    const formatDateDisplay = (lastChat, daysAgo) => {
        if (!lastChat && !daysAgo) {
            return { date: "No activity", timeAgo: "" };
        }

        if (daysAgo === 0) {
            return { date: lastChat || "Today", timeAgo: "Today" };
        } else if (daysAgo === 1) {
            return { date: lastChat || "Yesterday", timeAgo: "Yesterday" };
        } else if (daysAgo) {
            return { date: lastChat || "", timeAgo: `${daysAgo} days ago` };
        }

        return { date: lastChat || "", timeAgo: "" };
    };

    useEffect(() => {
        fetchNotification();
    }, []);

    const filteredNotifications = notifications.filter((n) => {
        const matchesSearch = n.username
            .toLowerCase()
            .includes(search.toLowerCase());
        const matchesUnread = showUnread ? !n.isRead : true;
        return matchesSearch && matchesUnread;
    });

    const sortedNotifications = [...filteredNotifications].sort((a, b) => {
        if (a.isRead !== b.isRead) {
            return a.isRead ? 1 : -1;
        }
        if (a.daysAgo === null && b.daysAgo === null) return 0;
        if (a.daysAgo === null) return 1;
        if (b.daysAgo === null) return -1;
        return a.daysAgo - b.daysAgo;
    });

    const unreadCount = notifications.filter((n) => !n.isRead).length;

    if (loading) {
        return (
            <div className='max-w-3xl mx-auto p-4'>
                <div className='flex justify-center items-center h-64'>
                    <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600'></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className='max-w-3xl mx-auto p-4'>
                <div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg'>
                    <p>Error: {error}</p>
                    <button
                        onClick={fetchNotification}
                        className='mt-2 text-sm underline hover:no-underline'
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className='max-w-3xl mx-auto p-4'>
            <div className='flex justify-between items-center mb-4'>
                <h2 className='text-xl font-bold'>Notifications</h2>
                {unreadCount > 0 && (
                    <button
                        onClick={markAllAsRead}
                        disabled={markingAllAsRead}
                        className={`text-sm text-white px-4 py-2 rounded-full! transition-all ${markingAllAsRead
                            ? "bg-teal-400 cursor-not-allowed opacity-70"
                            : "bg-teal-500 hover:bg-teal-600"
                            }`}
                    >
                        {markingAllAsRead ? (
                            <span className='flex items-center gap-2'>
                                <svg className='animate-spin h-4 w-4' viewBox='0 0 24 24'>
                                    <circle
                                        className='opacity-25'
                                        cx='12'
                                        cy='12'
                                        r='10'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        fill='none'
                                    />
                                    <path
                                        className='opacity-75'
                                        fill='currentColor'
                                        d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                                    />
                                </svg>
                                Marking all...
                            </span>
                        ) : (
                            "Mark all as read"
                        )}
                    </button>
                )}
            </div>

            <div className='flex gap-2 mb-4'>
                <input
                    type='text'
                    placeholder='Search users...'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className='flex-1 border border-gray-300 rounded-full px-4 py-2 focus:ring-2 focus:ring-teal-400 outline-none'
                />
                <button
                    onClick={handleUnreadToggle}
                    className={`px-4 py-2 rounded-full! border border-teal-500 transition-colors ${showUnread
                        ? "bg-teal-600 text-white border-teal-600"
                        : "border-teal-600 text-teal-600 hover:bg-teal-50"
                        }`}
                >
                    Unread ({unreadCount})
                </button>
            </div>

            <div className='space-y-2 max-h-[500px] overflow-y-auto custom-scroll'>
                {sortedNotifications.length === 0 ? (
                    <div className='text-center py-8 text-gray-500'>
                        {showUnread ? "No unread notifications" : "No notifications found"}
                    </div>
                ) : (
                    sortedNotifications.map((n) => {
                        const { date, timeAgo } = formatDateDisplay(n.lastChat, n.daysAgo);
                        const isMarking = markingAsRead[n.id];

                        return (
                            <div
                                key={n.id}
                                onClick={() => !isMarking && handleNotificationClick(n)}
                                className={`flex justify-between items-center p-3 rounded-lg border-2 transition-all ${isMarking
                                    ? "cursor-wait opacity-70"
                                    : "cursor-pointer hover:shadow-md"
                                    } ${!n.isRead
                                        ? "bg-purple-50 border-purple-300"
                                        : "border-gray-300 bg-white hover:bg-gray-50"
                                    }`}
                            >
                                <div className='flex items-center gap-3'>
                                    <div
                                        className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white ${n.color}`}
                                    >
                                        {n.username.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p
                                            className={`font-semibold ${!n.isRead ? "text-purple-900" : "text-gray-900"
                                                }`}
                                        >
                                            {n.username}
                                        </p>
                                        <p
                                            className={`text-sm ${!n.isRead ? "text-purple-700" : "text-gray-600"
                                                }`}
                                        >
                                            {n.lastChat ? "Last message" : "No messages yet"}
                                        </p>
                                    </div>
                                    {!n.isRead &&
                                        (isMarking ? (
                                            <svg
                                                className='animate-spin h-4 w-4 text-purple-600'
                                                viewBox='0 0 24 24'
                                            >
                                                <circle
                                                    className='opacity-25'
                                                    cx='12'
                                                    cy='12'
                                                    r='10'
                                                    stroke='currentColor'
                                                    strokeWidth='4'
                                                    fill='none'
                                                />
                                                <path
                                                    className='opacity-75'
                                                    fill='currentColor'
                                                    d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                                                />
                                            </svg>
                                        ) : (
                                            <span className='w-2 h-2 bg-purple-600 rounded-full animate-pulse'></span>
                                        ))}
                                </div>
                                <div className='text-right text-xs'>
                                    {date && (
                                        <p className='bg-gray-100 text-gray-600 px-2 py-1 rounded mb-1'>
                                            {date}
                                        </p>
                                    )}
                                    {timeAgo && (
                                        <p
                                            className={
                                                !n.isRead ? "text-purple-700" : "text-gray-500"
                                            }
                                        >
                                            {timeAgo}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
