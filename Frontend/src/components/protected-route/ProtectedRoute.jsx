import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function ProtectedRoute({ children }) {

    const { company, loading } = useAuth();

    // Jab tak auth check ho raha hai
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading...
            </div>
        );
    }

    // Login nahi hai
    if (!company) {
        return <Navigate to="/login" replace />;
    }

    // Login hai
    return children;
}

export default ProtectedRoute;