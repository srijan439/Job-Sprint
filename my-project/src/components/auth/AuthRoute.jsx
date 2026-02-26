import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AuthRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (user) {
        return <Navigate to={user.role === 'employer' ? "/dashboard" : "/candidate-dashboard"} replace />;
    }

    return children;
};

export default AuthRoute;
