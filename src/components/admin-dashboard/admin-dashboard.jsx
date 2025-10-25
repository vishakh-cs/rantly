import React, { useEffect, useState } from "react";
import Header from '../../components/header';


import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer 
} from "recharts";
import { 
  getActiveUsersApi, 
  getUserStatsApi, 
  getAllChatHistoryApi, 
  incrementUserMessageUsageApi 
} from "../../services/api";

const Admin_Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [newMessageLimit, setNewMessageLimit] = useState(0);
  const [totalActiveUsers, setTotalActiveUsers] = useState(0);
  const [userStats, setUserStats] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { activeUsers } = await getActiveUsersApi();
        const userStatsData = await getUserStatsApi();
        const chatHistoryData = await getAllChatHistoryApi();

        setTotalActiveUsers(activeUsers);
        setUserStats(userStatsData);
        setChatHistory(chatHistoryData);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleIncreaseMessageLimit = async () => {
    if (!selectedUser || newMessageLimit <= selectedUser.totalMessages) return;
    try {
      await incrementUserMessageUsageApi(selectedUser.userId, newMessageLimit);
      setShowForm(false);
      setShowDialog(true); // Show dialog on success
    } catch (error) {
      console.error("Error updating message limit:", error);
    }
  };

  if (loading) return <div className="text-center text-xl font-bold">Loading...</div>;

  return (
    <div className="dashboard-wrapper">
      <div className="header-wrapper p-3">
        <Header />


      </div>
      <div className="bg-blue-500 text-black text-center p-4 rounded-lg shadow-md text-2xl font-semibold">
        Welcome, Admin
      </div>

      
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-600">Total Active Users</h2>
          <p className="text-4xl font-bold text-blue-600 mt-2">{totalActiveUsers}</p>
        </div>

        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-600 mb-4">User Messages Usage</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={userStats}>
              <XAxis dataKey="userId" hide />
              <YAxis />
              <Tooltip />
              <CartesianGrid strokeDasharray="3 3" />
              <Bar dataKey="totalMessages" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center mt-4">
            <button onClick={() => setShowForm(true)} className="bg-green-600 text-black px-4 py-2 rounded-lg shadow-md hover:bg-green-700">
              Increase Message Limit
            </button>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-600 mb-4">Increase User Message Limit</h2>

          <input type="text" placeholder="Search user ID..." className="border p-2 w-full mb-2 text-center" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          
          <select className="border p-2 w-full mb-2 text-center" onChange={(e) => {
              const user = userStats.find((user) => user.userId === e.target.value);
              setSelectedUser(user);
              setNewMessageLimit(user ? user.limitMessages : 0);
            }}>
            <option value="">Select User</option>
            {userStats.filter((user) => user.userId.toLowerCase().includes(searchQuery.toLowerCase())).map((user) => (
              <option key={user.userId} value={user.userId}>{user.userId} (Current: {user.limitMessages})</option>
            ))}
          </select>

          {selectedUser && (
            <>
              <input type="number" className="border p-2 w-full mb-2 text-center" value={newMessageLimit} onChange={(e) => setNewMessageLimit(parseInt(e.target.value, 10))} />
              <div className="flex justify-center gap-4">
                <button onClick={handleIncreaseMessageLimit} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  Update Limit
                </button>
                <button onClick={() => setShowForm(false)} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {showDialog && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h2 className="text-xl font-semibold text-gray-700">Message Limit Updated</h2>
            <p className="text-gray-500 mt-2">
              The message limit for {selectedUser?.userId} has been successfully updated.
            </p>
            <button 
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              onClick={() => setShowDialog(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}

      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-600 text-center mb-4">Recent Chats</h2>
        <table className="w-full border-collapse border border-gray-300 text-center">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">User ID</th>
              <th className="border p-2">Chat Name</th>
              <th className="border p-2">Last Message</th>
            </tr>
          </thead>
          <tbody>
            {chatHistory.map((chat) => (
              <tr key={chat.chatId} className="border">
                <td className="border p-2">{chat.userId}</td>
                <td className="border p-2">{chat.chatName}</td>
                <td className="border p-2">
  {chat.history.length > 0 
    ? chat.history[chat.history.length - 1].user || chat.history[chat.history.length - 1].rantly 
    : "No messages yet"}
</td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin_Dashboard;
