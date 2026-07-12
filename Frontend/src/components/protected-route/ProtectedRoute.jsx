import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function ProtectedRoute({ children }) {

    const {
        company,
        loading,
    } = useAuth();

    if (loading) {

        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading...
            </div>
        );

    }

    if (!company) {

        return <Navigate to="/login" replace />;

    }

    return children;

}

export default ProtectedRoute;