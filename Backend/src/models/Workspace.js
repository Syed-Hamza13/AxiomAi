import mongoose from "mongoose";

const workspaceSchema = new mongoose.Schema(
    {

        companyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Company",
            required: true,
            unique: true
        },

        companyName: {
            type: String,
            required: true,
            trim: true
        },

        chatbotName: {
            type: String,
            required: true,
            trim: true
        },

        chatbotSlug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        }

    },
    {
        timestamps: true
    }
);

const Workspace = mongoose.model(
    "Workspace",
    workspaceSchema
);

export default Workspace;