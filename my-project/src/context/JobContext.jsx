import { createContext, useContext, useState, useEffect } from "react";

const JobContext = createContext();

const API_URL = "http://localhost:5000/api/jobs";

export const JobProvider = ({ children }) => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchJobs = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setJobs(data);
        } catch (error) {
            console.error("Failed to fetch jobs:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const addJob = async (jobData) => {
        try {
            const user = JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user"));
            if (!user?.token) return { success: false, message: "Not authenticated" };

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify(jobData)
            });

            const data = await response.json();
            if (response.ok) {
                setJobs([data, ...jobs]);
                return { success: true, job: data };
            }
            return { success: false, message: data.message };
        } catch (error) {
            return { success: false, message: "Server connection failed" };
        }
    };

    const deleteJob = async (jobId) => {
        try {
            const user = JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user"));
            const response = await fetch(`${API_URL}/${jobId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${user.token}` }
            });

            if (response.ok) {
                setJobs(jobs.filter(job => job._id !== jobId));
                return { success: true };
            }
            return { success: false };
        } catch (error) {
            return { success: false };
        }
    };

    const updateJobStatus = async (jobId, status) => {
        try {
            const user = JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user"));
            const response = await fetch(`${API_URL}/${jobId}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify({ status })
            });

            if (response.ok) {
                const updatedJob = await response.json();
                setJobs(jobs.map(job => job._id === jobId ? updatedJob : job));
                return { success: true };
            }
            return { success: false };
        } catch (error) {
            return { success: false };
        }
    };

    return (
        <JobContext.Provider value={{ jobs, addJob, deleteJob, updateJobStatus, loading, fetchJobs }}>
            {children}
        </JobContext.Provider>
    );
};

export const useJobs = () => {
    const context = useContext(JobContext);
    if (!context) {
        throw new Error("useJobs must be used within a JobProvider");
    }
    return context;
};
