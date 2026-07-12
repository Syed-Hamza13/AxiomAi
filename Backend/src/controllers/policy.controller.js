import Policy from "../models/Policy.js";
import processPolicy from "../services/document/processPolicy.js";

export const uploadPolicy = async (req, res) => {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "No DOCX file uploaded."

            });

        }

        const policy = await Policy.create({

            workspaceId: req.workspace._id,

            originalFileName: req.file.originalname,

            storedFileName: req.file.filename,

            filePath: req.file.path,

            fileSize: req.file.size,

            mimeType: req.file.mimetype,

            status: "UPLOADED"

        });

        processPolicy(policy._id);

        return res.status(201).json({

            success: true,

            message: "Policy uploaded successfully.", 

            policy

        });

    } catch (error) {

        console.error("Upload Policy Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error"

        });

    }

};

export const getPolicies = async (req, res) => {

    try {

        const policies = await Policy.find({

            workspaceId: req.workspace._id

        })
        .select(
            "originalFileName fileSize status createdAt"
        )
        .sort({
            createdAt: -1
        });

        return res.status(200).json({

            success: true,

            policies

        });

    } catch (error) {

        console.error("Get Policies Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error"

        });

    }

};