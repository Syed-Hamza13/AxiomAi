import Workspace from "../models/Workspace.js";

export const getChatbot = async (req, res) => {

    try {

        const { slug } = req.params;

        const workspace = await Workspace.findOne({
            chatbotSlug: slug
        });

        if (!workspace) {

            return res.status(404).json({
                success: false,
                message: "Chatbot not found."
            });

        }

        return res.status(200).json({

            success: true,

            chatbot: {

                companyName: workspace.companyName,

                chatbotName: workspace.chatbotName,

                chatbotSlug: workspace.chatbotSlug

            }

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error"

        });

    }

};