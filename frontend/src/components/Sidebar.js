import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css"; 

const Sidebar = ({ selectedProjectName, selectedProjectId, setActiveTab, expandProjectsMenu, onProjectsClick }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [showProjectsSubMenu, setShowProjectsSubMenu] = useState(false);
    const [showProjectDetailsSubMenu, setShowProjectDetailsSubMenu] = useState(false);
    const [showActivitiesSubMenu, setShowActivitiesSubMenu] = useState(false);
    const [showManpowerSubMenu, setShowManpowerSubMenu] = useState(false);
    const [showStaffsSubMenu, setShowStaffsSubMenu] = useState(false);
    const [showLaboursSubMenu, setShowLaboursSubMenu] = useState(false);

    useEffect(() => {
        setShowProjectsSubMenu(expandProjectsMenu);
    }, [expandProjectsMenu]);

    function handleProjectsClick() {
        if (onProjectsClick) {
            onProjectsClick();
        }
        navigate("/projects");
        setShowProjectsSubMenu(false);
    }

    function handleLogout() {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        navigate("/login", { replace: true });

        setShowProjectsSubMenu(false);
        setShowProjectDetailsSubMenu(false);
        setShowActivitiesSubMenu(false);
    }

    const isActiveRoute = (path) => location.pathname === path;

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <img src="/logo.jpg" alt="Company Logo" className="logo" />
                <h2>LOTUS CONSTRUCTION</h2>
            </div>
            <nav>
                <ul>
                    <li>
                        <Link to="/home" className={isActiveRoute("/home") ? "active" : ""}>
                            🏠 Home
                        </Link>
                    </li>
                    <li>
                        <Link to="/dashboard" className={isActiveRoute("/dashboard") ? "active" : ""}>
                            📊 Dashboard
                        </Link>
                    </li>

                    {/* Projects Section */}
                    <li>
                        <button
                            className={`sidebar-header ${isActiveRoute("/projects") ? "active" : ""}`}
                            onClick={handleProjectsClick}
                        >
                            📁 Projects
                        </button>
                        <ul className={`sub-menu ${showProjectsSubMenu ? "show" : ""}`}>
                            {selectedProjectId && (
                                <>
                                    {selectedProjectName && (
                                        <div className="project-name">
                                            <h3>{selectedProjectName}</h3>
                                        </div>
                                    )}

                                    <li>
                                        <button
                                            onClick={() => setActiveTab("client")}
                                            className={isActiveRoute("/projects/client") ? "active" : ""}
                                        >
                                            👤 Client Details
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            onClick={() => setActiveTab("general")}
                                            className={isActiveRoute("/projects/general") ? "active" : ""}
                                        >
                                            ⚙️ General
                                        </button>
                                    </li>

                                    {/* Project Details Section */}
                                    <li>
                                        <button
                                            onClick={() => setShowProjectDetailsSubMenu(!showProjectDetailsSubMenu)}
                                            className={isActiveRoute("/projects/project-details") ? "active" : ""}
                                        >
                                            📋 Project Details
                                        </button>
                                        <ul className={`sub-menu ${showProjectDetailsSubMenu ? "show" : ""}`}>
                                            <li>
                                                <button
                                                    onClick={() => setActiveTab("project-materials")}
                                                    className={isActiveRoute("/projects/project-details/materials") ? "active" : ""}
                                                >
                                                    🧱 Materials
                                                </button>
                                            </li>

                                            {/* Manpower Section */}
                                            <li>
                                                <button onClick={() => setShowManpowerSubMenu(!showManpowerSubMenu)}>
                                                    👷 Manpower
                                                </button>
                                                <ul className={`sub-menu ${showManpowerSubMenu ? "show" : ""}`}>
                                                    {/* Staffs Submenu */}
                                                    <li>
                                                        <button onClick={() => setShowStaffsSubMenu(!showStaffsSubMenu)}>
                                                            🏢 Staffs
                                                        </button>
                                                        <ul className={`sub-menu ${showStaffsSubMenu ? "show" : ""}`}>
                                                            <li>
                                                                <button
                                                                    onClick={() => setActiveTab("manpower-engineers")}
                                                                >
                                                                    🏗️ Engineers
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    onClick={() => setActiveTab("manpower-admin")}
                                                                >
                                                                    🏛️ Admin
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    onClick={() => setActiveTab("manpower-accounts")}
                                                                >
                                                                    💰 Accounts
                                                                </button>
                                                            </li>
                                                        </ul>
                                                    </li>

                                                    {/* Labours Submenu */}
                                                    <li>
                                                        <button onClick={() => setShowLaboursSubMenu(!showLaboursSubMenu)}>
                                                            🔨 Labours
                                                        </button>
                                                        <ul className={`sub-menu ${showLaboursSubMenu ? "show" : ""}`}>
                                                            <li>
                                                                <button
                                                                    onClick={() => setActiveTab("labour-skilled")}
                                                                >
                                                                    🛠️ Skilled
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    onClick={() => setActiveTab("labour-unskilled")}
                                                                >
                                                                    ⚒️ Unskilled
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    onClick={() => setActiveTab("labour-semiskilled")}
                                                                >
                                                                    🏗️ Semiskilled
                                                                </button>
                                                            </li>
                                                        </ul>
                                                    </li>
                                                </ul>
                                            </li>

                                            <li>
                                                <button
                                                    onClick={() => setActiveTab("project-progress")}
                                                    className={isActiveRoute("/projects/project-details/progress") ? "active" : ""}
                                                >
                                                    📊 Progress Report
                                                </button>
                                            </li>
                                        </ul>
                                    </li>

                                    {/* Tasks Section */}
                                    <li>
                                        <button
                                            onClick={() => setActiveTab("tasks")}
                                            className={isActiveRoute("/projects/tasks") ? "active" : ""}
                                        >
                                            📋 Tasks
                                        </button>
                                    </li>

                                    {/* Activities Section */}
                                    <li>
                                        <button
                                            onClick={() => setShowActivitiesSubMenu(!showActivitiesSubMenu)}
                                            className={isActiveRoute("/projects/activities") ? "active" : ""}
                                        >
                                            ⚒️ Activities
                                        </button>
                                        <ul className={`sub-menu ${showActivitiesSubMenu ? "show" : ""}`}>
                                            <li>
                                                <button
                                                    onClick={() => setActiveTab("activities-materials")}
                                                    className={isActiveRoute("/projects/activities/materials") ? "active" : ""}
                                                >
                                                    📝 Materials
                                                </button>
                                            </li>
                                            <li>
                                                <button
                                                    onClick={() => setActiveTab("activities-manpower")}
                                                    className={isActiveRoute("/projects/activities/manpower") ? "active" : ""}
                                                >
                                                    👷 Manpower
                                                </button>
                                            </li>
                                            <li>
                                                <button
                                                    onClick={() => setActiveTab("activities-progress")}
                                                    className={isActiveRoute("/projects/activities/progress") ? "active" : ""}
                                                >
                                                    📊 Progress Report
                                                </button>
                                            </li>
                                        </ul>
                                    </li>
                                </>
                            )}
                        </ul>
                    </li>

                    <li>
                        <button className="logout-btn" onClick={handleLogout}>
                            🔓 Logout
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;
