import { useState } from "react";
import { HiOutlineMenu } from "react-icons/hi";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Dashboard/Sidebar/Sidebar";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      {sidebarOpen && (
        <button
          aria-label="Close dashboard menu"
          className="dashboard-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div>
        <div className="dashboard-mobile-bar">
          <button
            aria-label="Open dashboard menu"
            onClick={() => setSidebarOpen(true)}
          >
            <HiOutlineMenu />
          </button>
          <strong>Dashboard</strong>
          <span aria-hidden="true" />
        </div>
        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
