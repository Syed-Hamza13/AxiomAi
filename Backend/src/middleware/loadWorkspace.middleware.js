import Workspace from "../models/Workspace.js";

const loadWorkspace = async (req, res, next) => {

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

        req.workspace = workspace;

        next();

    } catch (error) {

        console.error("Load Workspace Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error"

        });

    }

};

export default loadWorkspace;