import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function PublicRoute({ children }) {

    const { company, loading } = useAuth();

    // Wait until auth check completes
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading...
            </div>
        );
    }

    // Already logged in
    if (company) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

export default PublicRoute;