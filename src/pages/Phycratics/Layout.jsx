import React, { useState } from "react";
import Sidebar from "../../components/sidebar/PsycraticsSidebar";
import { Outlet } from "react-router-dom"; 

export default function PhycraticsLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex h-screen w-full bg-gray-50">
      <div className={`${isCollapsed ? "w-20" : "w-72"} transition-all duration-300`}>
        <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      </div>
      <div className="flex-1 overflow-y-auto p-6">
        <Outlet /> 
      </div>
    </div>
  );
}
