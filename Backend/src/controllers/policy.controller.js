import Policy from "../models/Policy.js";
import processPolicy from "../services/document/processPolicy.js";

import fs from "fs";

import { getCollection } from "../services/vectordb/chroma.client.js";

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

export const deletePolicy = async (req, res) => {

    try {

        const { policyId } = req.params;

        const policy = await Policy.findOne({

            _id: policyId,

            workspaceId: req.workspace._id,

        });

        if (!policy) {

            return res.status(404).json({

                success: false,

                message: "Policy not found.",

            });

        }

        // Delete Physical File

        if (

            policy.filePath &&

            fs.existsSync(policy.filePath)

        ) {

            fs.unlinkSync(policy.filePath);

        }

        // Delete Chroma Chunks + Embeddings

        const collection = await getCollection();

        await collection.delete({

            where: {

                policyId: policy._id.toString(),

            },

        });

        // Delete Mongo Record

        await Policy.findByIdAndDelete(policy._id);

        return res.status(200).json({

            success: true,

            message: "Policy deleted successfully.",

        });

    }

    catch (error) {

        console.error("Delete Policy Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

        });

    }

};