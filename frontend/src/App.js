import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
    const token = localStorage.getItem("access_token"); // Check if user is logged in

    return (
        <Router>
            <Routes>
                {/* ✅ If user is logged in, go to HomePage. Otherwise, go to Login */}
                <Route path="/" element={<Navigate to="/login" replace />} />

{/* Public Route - Login */}
<Route path="/login" element={<Login />} />

{/* Protected Routes */}
<Route element={<ProtectedRoute />}>
  <Route element={<Layout />}>
    <Route path="/home" element={<HomePage />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/projects/:id?" element={<Projects />} />
    <Route path="/tasks" element={<Tasks />} />
                    </Route>
                </Route>
            </Routes>
        </Router>
    );
};

export default App;
