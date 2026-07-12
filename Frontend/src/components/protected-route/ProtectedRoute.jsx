import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function ProtectedRoute({ children }) {

    const {
        company,
        workspace,
        loading,
    } = useAuth();

    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center">

                Loading...

            </div>

        );

    }

    // Not Logged In
    if (!company) {

        return <Navigate to="/login" replace />;

    }

    // Logged In but Workspace Not Created
    if (!workspace) {

        return <Navigate to="/onboarding" replace />;

    }

    return children;

}

export default ProtectedRoute;