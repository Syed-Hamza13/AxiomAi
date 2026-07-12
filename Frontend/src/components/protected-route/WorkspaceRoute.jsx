import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function WorkspaceRoute({ children }) {

    const {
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

    if (!workspace) {

        return <Navigate to="/onboarding" replace />;

    }

    return children;

}

export default WorkspaceRoute;