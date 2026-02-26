import { createContext, useContext, useState, useEffect } from "react";

const ApplicationContext = createContext();

const API_URL = "http://localhost:5000/api/applications";

export const ApplicationProvider = ({ children }) => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchApplications = async (role) => {
        try {
            const user = JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user"));
            if (!user?.token) return;

            const endpoint = role === 'employer' ? '/employer' : '/candidate';
            const response = await fetch(`${API_URL}${endpoint}`, {
                headers: { 'Authorization': `Bearer ${user.token}` }
            });
            const data = await response.json();
            setApplications(data);
        } catch (error) {
            console.error("Failed to fetch applications:", error);
        } finally {
            setLoading(false);
        }
    };

    const applyForJob = async (applicationData) => {
        try {
            const user = JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user"));
            if (!user?.token) return { success: false, message: "Not authenticated" };

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify(applicationData)
            });

            const data = await response.json();
            if (response.ok) {
                setApplications([data, ...applications]);
                return { success: true };
            }
            return { success: false, message: data.message };
        } catch (error) {
            return { success: false, message: "Server connection failed" };
        }
    };

    const updateApplicationStatus = async (appId, status) => {
        try {
            const user = JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user"));
            const response = await fetch(`${API_URL}/${appId}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify({ status })
            });

            if (response.ok) {
                const updatedApp = await response.json();
                setApplications(applications.map(app => app._id === appId ? updatedApp : app));
                return { success: true };
            }
            return { success: false };
        } catch (error) {
            return { success: false };
        }
    };

    const hasApplied = (jobId, userEmail) => {
        return applications.some(app => {
            const appJobId = typeof app.jobId === 'object' ? app.jobId._id : app.jobId;
            return appJobId === jobId && app.email === userEmail;
        });
    };

    return (
        <ApplicationContext.Provider value={{ applications, applyForJob, hasApplied, updateApplicationStatus, loading, fetchApplications }}>
            {children}
        </ApplicationContext.Provider>
    );
};

export const useApplications = () => {
    const context = useContext(ApplicationContext);
    if (!context) {
        throw new Error("useApplications must be used within an ApplicationProvider");
    }
    return context;
};
