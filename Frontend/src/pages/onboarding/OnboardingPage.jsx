import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";
import { setupWorkspace } from "@/services/workspace.service";

function OnboardingPage() {

    const navigate = useNavigate();

    const { loadWorkspace } = useAuth();

    const [companyName, setCompanyName] = useState("");

    const [chatbotName, setChatbotName] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await setupWorkspace({

                companyName,

                chatbotName

            });

            await loadWorkspace();

            navigate("/dashboard", {
                replace: true
            });

        } catch (error) {

            alert(

                error.response?.data?.message ||

                "Something went wrong."

            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center">

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md space-y-4"
            >

                <h1 className="text-2xl font-bold">

                    Setup Your Workspace

                </h1>

                <input
                    className="w-full border rounded p-2"
                    placeholder="Company Name"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                />

                <input
                    className="w-full border rounded p-2"
                    placeholder="Chatbot Name"
                    value={chatbotName}
                    onChange={(e) => setChatbotName(e.target.value)}
                />

                <button
                    type="submit"
                    className="w-full border rounded p-2"
                    disabled={loading}
                >

                    {

                        loading

                            ? "Creating..."

                            : "Create Workspace"

                    }

                </button>

            </form>

        </div>

    );

}

export default OnboardingPage;