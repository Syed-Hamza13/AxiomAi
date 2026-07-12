import mongoose from "mongoose";

const policySchema = new mongoose.Schema(

    {

        workspaceId: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Workspace",

            required: true,

            index: true

        },

        originalFileName: {

            type: String,

            required: true,

            trim: true

        },

        storedFileName: {

            type: String,

            required: true,

            trim: true

        },

        filePath: {

            type: String,

            required: true

        },

        fileSize: {

            type: Number,

            required: true

        },

        mimeType: {

            type: String,

            required: true

        },

        status: {

            type: String,

            enum: [

                "UPLOADED",

                "PROCESSING",

                "READY",

                "FAILED"

            ],

            default: "UPLOADED"

        }

    },

    {

        timestamps: true

    }

);

const Policy = mongoose.model(
    "Policy",
    policySchema
);

export default Policy;