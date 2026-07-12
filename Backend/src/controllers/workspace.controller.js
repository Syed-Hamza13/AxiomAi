import Workspace from "../models/Workspace.js";
import generateSlug from "../utils/generateSlug.js";

export const setupWorkspace = async (req, res) => {

    try {

        const { companyName, chatbotName } = req.body;

        if (!companyName || !chatbotName) {

            return res.status(400).json({

                success: false,

                message: "Company Name and Chatbot Name are required."

            });

        }

        // Check if workspace already exists
        const existingWorkspace = await Workspace.findOne({

            companyId: req.company._id

        });

        if (existingWorkspace) {

            return res.status(409).json({

                success: false,

                message: "Workspace already exists."

            });

        }

        const chatbotSlug = generateSlug(companyName);

        const workspace = await Workspace.create({

            companyId: req.company._id,

            companyName,

            chatbotName,

            chatbotSlug

        });

        return res.status(201).json({

            success: true,

            message: "Workspace created successfully.",

            workspace

        });

    } catch (error) {

        console.error("Workspace Setup Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error"

        });

    }

};

export const getWorkspace = async (req, res) => {

    try {

        const workspace = await Workspace.findOne({

            companyId: req.company._id

        });

        if (!workspace) {

            return res.status(404).json({

                success: false,

                message: "Workspace not found."

            });

        }

        return res.status(200).json({

            success: true,

            workspace

        });

    } catch (error) {

        console.error("Get Workspace Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error"

        });

    }

};

export const updateWorkspace = async (req, res) => {

    return res.status(200).json({

        success: true,

        message: "Update Workspace API Working"

    });

};