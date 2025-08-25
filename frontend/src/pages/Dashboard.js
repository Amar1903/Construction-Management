import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";
import "./PageStyles.css";

const Dashboard = () => {
    const [projects, setProjects] = useState([]);
    const [totalRevenue, setTotalRevenue] = useState(0);
    const [totalProjects, setTotalProjects] = useState(0);

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/api/projects/")
            .then((response) => {
                setProjects(response.data.projects);
                calculateMetrics(response.data.projects);
            })
            .catch((error) => console.error("Error fetching projects:", error));
    }, []);

    const calculateMetrics = (projects) => {
        const revenue = projects.reduce((sum, project) => sum + parseFloat(project.estimation_amount || 0), 0);
        setTotalRevenue(revenue);
        setTotalProjects(projects.length);
    };

    return (
        <div className="page-content">
            <div className="dashboard-container">
                <h2>Project Dashboard</h2>
                <div className="dashboard-summary">
                    <div className="summary-card">
                        <h3>Total Revenue</h3>
                        <p>Rs.{totalRevenue.toLocaleString()}</p>
                    </div>
                    <div className="summary-card">
                        <h3>Number of Projects</h3>
                        <p>{totalProjects}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
