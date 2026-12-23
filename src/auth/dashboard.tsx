import SideMenuScreen from "./sideMenu";
import '../styles/dashboard.css';
import { useLocation, useNavigate } from "react-router-dom";
import StaffDetailsScreen from "./staffDetails";

const VALID_TABS = new Set(["dashboard", "staffDetails", "staffAttendance", "settings"]);

function DashboardScreen() {
    const location = useLocation();
    const navigate = useNavigate();

    const currentPath = location.pathname.replace("/", "");
    const activeTab = VALID_TABS.has(currentPath) ? currentPath : "dashboard";
    const setActiveTab = (tab: string) => {
        navigate(`/${tab}`);
    };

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
        {
            title: "In-Active Staff",
            value: "29",
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            )
        }
    ];

    const staffList = [
        {
            id: 1,
            name: "Sarah Jenkins",
            role: "Senior Software Engineer",
            department: "Engineering",
            email: "sarah.j@projecta.com",
            rating: "4.9",
            tasksCompleted: 142,
            status: "Active",
            avatarColor: "#7C3AED",
            initials: "SJ"
        },
        {
            id: 2,
            name: "Michael Vance",
            role: "UI/UX Product Designer",
            department: "Design",
            email: "michael.v@projecta.com",
            rating: "4.8",
            tasksCompleted: 118,
            status: "Active",
            avatarColor: "#2563EB",
            initials: "MV"
        },
        {
            id: 3,
            name: "Elena Rostova",
            role: "Lead Systems Architect",
            department: "DevOps",
            email: "elena.r@projecta.com",
            rating: "5.0",
            tasksCompleted: 156,
            status: "Active",
            avatarColor: "#059669",
            initials: "ER"
        },
        {
            id: 4,
            name: "David Kim",
            role: "Frontend Developer",
            department: "Engineering",
            email: "david.k@projecta.com",
            rating: "4.7",
            tasksCompleted: 98,
            status: "Active",
            avatarColor: "#D97706",
            initials: "DK"
        },
        {
            id: 5,
            name: "Jessica Taylor",
            role: "QA Engineering Lead",
            department: "Testing",
            email: "jessica.t@projecta.com",
            rating: "4.9",
            tasksCompleted: 134,
            status: "On Leave",
            avatarColor: "#DB2777",
            initials: "JT"
        },
        {
            id: 6,
            name: "Jes",
            role: "QA Engineering",
            department: "Testing",
            email: "jes.t@projecta.com",
            rating: "4.9",
            tasksCompleted: 139,
            status: "On Leave",
            avatarColor: "#DB2777",
            initials: "JT"
        },
        {
            id: 7,
            name: "Kim",
            role: "Frontend Developer",
            department: "Engineering",
            email: "kim.k@projecta.com",
            rating: "4.7",
            tasksCompleted: 93,
            status: "On Leave",
            avatarColor: "#D97706",
            initials: "DK"
        },
        {
            id: 8,
            name: "leon",
            role: "Backend Developer",
            department: "Engineering",
            email: "leon.k@projecta.com",
            rating: "4.7",
            tasksCompleted: 83,
            status: "On Leave",
            avatarColor: "#D97706",
            initials: "DK"
        },
        {
            id: 9,
            name: "angilya",
            role: "Backend Developer",
            department: "Engineering",
            email: "leon.k@projecta.com",
            rating: "4.7",
            tasksCompleted: 83,
            status: "On Leave",
            avatarColor: "#D97706",
            initials: "DK"
        }
    ];


    return (
        <div className="dashboard-layout">
            <SideMenuScreen activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Main Content Area */}
            <main className="dashboard-main-content">
                {/* Header Top Bar */}
                {activeTab !== "staffDetails" && (
                    <header className="dashboard-header">
                        <div className="header-left">
                            <h1 className="dash-title">
                                {activeTab === "dashboard" && "Dashboard"}
                                {activeTab === "staffAttendance" && "Staff Attendance"}
                                {activeTab === "settings" && "Settings"}
                            </h1>
                            {activeTab === "dashboard" && (
                                <p className="dash-subtitle">Welcome back! Here is what's happening with your workspace today.</p>
                            )}
                        </div>
                        {activeTab === "dashboard" && (
                            <div className="header-actions">
                                <button className="icon-badge-btn" title="Notifications">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                                    </svg>
                                    <span className="dot-indicator" />
                                </button>
                            </div>
                        )}
                    </header>
                )}

                {activeTab === "staffDetails" && <StaffDetailsScreen />}

                {/* Dashboard Main Tab Content */}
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

                        {/* Best Staff List Section */}
                        <section className="bestStaff-layout">
                            <div className="bestStaff-header">
                                <h2 className="bestStaff-title">
                                    <span>Top Performing Staff</span>
                                </h2>
                            </div>

                            <div className="staff-table-wrapper">
                                <table className="staff-table">
                                    <thead>
                                        <tr>
                                            <th>Staff Member</th>
                                            <th>Role & Department</th>
                                            <th>Rating</th>
                                            <th>Tasks Done</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {staffList.map((staff) => (
                                            <tr key={staff.id}>
                                                <td>
                                                    <div className="staff-user-cell">
                                                        <div className="staff-avatar-circle" style={{ backgroundColor: staff.avatarColor }}>
                                                            {staff.initials}
                                                        </div>
                                                        <div className="staff-user-info">
                                                            <span className="staff-user-name">{staff.name}</span>
                                                            <span className="staff-user-email">{staff.email}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className="staff-role-badge">{staff.role} ({staff.department})</span>
                                                </td>
                                                <td>
                                                    <span className="staff-rating-badge">
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBF24" stroke="none">
                                                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                                        </svg>
                                                        {staff.rating}
                                                    </span>
                                                </td>
                                                <td>{staff.tasksCompleted}</td>
                                                <td>
                                                    <span className={`staff-status-pill ${staff.status.toLowerCase().replace(" ", "-")}`}>
                                                        {staff.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}

export default DashboardScreen;