import { Button } from "@/components/ui/button";
import { Copy, ExternalLink, Building2, Bot } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

function WorkspaceOverview() {

    const { workspace } = useAuth();

    if (!workspace) return null;

    const chatbotUrl =
        `${window.location.origin}/chat/${workspace.chatbotSlug}`;

    const handleCopy = async () => {

        await navigator.clipboard.writeText(chatbotUrl);

        alert("Chatbot URL copied successfully.");

    };

    const handleOpen = () => {

        window.open(chatbotUrl, "_blank");

    };

    return (

        <div
            className="
                rounded-2xl
                border
                dark:border-zinc-800
                border-zinc-200

                dark:bg-zinc-900
                bg-white

                p-6
            "
        >

            <div className="flex items-start justify-between">

                <div>

                    <h2 className="
                        text-2xl
                        font-bold
                        dark:text-white
                        text-zinc-900
                    ">

                        Workspace Overview

                    </h2>

                    <p className="
                        mt-1
                        text-sm
                        dark:text-zinc-400
                        text-zinc-500
                    ">

                        Manage your company chatbot and AI workspace.

                    </p>

                </div>

            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-6">

                <div className="
                    rounded-xl
                    border
                    dark:border-zinc-800
                    border-zinc-200
                    p-5
                ">

                    <div className="flex items-center gap-2">

                        <Building2
                            className="w-5 h-5 text-emerald-500"
                        />

                        <p className="font-medium">

                            Company

                        </p>

                    </div>

                    <h3 className="
                        mt-3
                        text-xl
                        font-semibold
                        dark:text-white
                        text-zinc-900
                    ">

                        {workspace.companyName}

                    </h3>

                </div>

                <div className="
                    rounded-xl
                    border
                    dark:border-zinc-800
                    border-zinc-200
                    p-5
                ">

                    <div className="flex items-center gap-2">

                        <Bot
                            className="w-5 h-5 text-indigo-500"
                        />

                        <p className="font-medium">

                            Chatbot

                        </p>

                    </div>

                    <h3 className="
                        mt-3
                        text-xl
                        font-semibold
                        dark:text-white
                        text-zinc-900
                    ">

                        {workspace.chatbotName}

                    </h3>

                </div>

            </div>

            <div
                className="
                    mt-8
                    rounded-xl
                    border
                    dark:border-zinc-800
                    border-zinc-200
                    p-5
                "
            >

                <p className="
                    text-sm
                    dark:text-zinc-400
                    text-zinc-500
                ">

                    Chatbot URL

                </p>

                <div
                    className="
                        mt-3
                        flex
                        flex-col
                        md:flex-row
                        gap-4
                        md:items-center
                        justify-between
                    "
                >

                    <code
                        className="
                            break-all
                            text-sm
                            dark:text-emerald-400
                            text-emerald-700
                        "
                    >

                        {chatbotUrl}

                    </code>

                    <div className="flex gap-3">

                        <Button
                            variant="outline"
                            onClick={handleCopy}
                        >

                            <Copy className="w-4 h-4 mr-2" />

                            Copy

                        </Button>

                        <Button
                            onClick={handleOpen}
                        >

                            <ExternalLink className="w-4 h-4 mr-2" />

                            Open

                        </Button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default WorkspaceOverview;