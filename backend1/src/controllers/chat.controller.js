import Workspace from "../models/Workspace.js";

export const sendMessage = async (req, res) => {

    try {

        const { slug } = req.params;

        const { message } = req.body;

        if (!message) {

            return res.status(400).json({

                success: false,

                message: "Message is required."

            });

        }

        const workspace = await Workspace.findOne({

            chatbotSlug: slug

        });

        if (!workspace) {

            return res.status(404).json({

                success: false,

                message: "Chatbot not found."

            });

        }

        // 🔥 Abhi Dummy Response
        return res.status(200).json({

            success: true,

            answer: `Dummy response for ${workspace.companyName}`,

            sources: []

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error"

        });

    }

};