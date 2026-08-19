import { useState } from "react";
import SidemenuScreen from "./sideMenu";
import "./dashboard.css";

function DashboardScreen() {
    const [activeTab, setActiveTab] = useState("dashboard");

    const stats = [
        {
            title: "Total Staff",
            value: "44",
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            )
        },
        {
            title: "Active Staff",
            value: "15",
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            )
        },
    ];

    return (
        <div className="dashboard-layout">
            {/* Side Navigation Menu */}
            <SidemenuScreen activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Main Content Area */}
            <main className="dashboard-main-content">
                {/* Header Top Bar */}
                <header className="dashboard-header">
                    <div className="header-left">
                        <h1 className="dash-title">
                            {activeTab === "dashboard" && "Dashboard"}
                            {activeTab === "staffDetails" && "Staff Details"}
                            {activeTab === "staffAttendance" && "Staff Attendance"}
                            {activeTab === "settings" && "Settings"}
                        </h1>
                        <p className="dash-subtitle">Welcome back! Here is what's happening with your workspace today.</p>
                    </div>

                    <div className="header-actions">
                        <button className="icon-badge-btn" title="Notifications">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="dot-indicator" />
                        </button>
                    </div>
                </header>

                {/* Main Tab Content */}
                {activeTab === "dashboard" && (
                    <>
                        {/* Stats Metrics Cards */}
                        <section className="stats-grid">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="stat-card">
                                    <div className="stat-header">
                                        <span className="stat-icon-wrapper">{stat.icon}</span>
                                    </div>
                                    <div className="stat-body">
                                        <span className="stat-title">{stat.title}</span>
                                        <h3 className="stat-value">{stat.value}</h3>
                                    </div>
                                </div>
                            ))}
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}

export default DashboardScreen;