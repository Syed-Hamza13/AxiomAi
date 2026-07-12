import Policy from "../../models/Policy.js";

import extractText from "./extractText.js";

const processPolicy = async (policyId) => {

    try {

        // Status -> PROCESSING
        await Policy.findByIdAndUpdate(

            policyId,

            {

                status: "PROCESSING"

            }

        );

        // Policy Details
        const policy = await Policy.findById(policyId);

        if (!policy) {

            throw new Error("Policy not found.");

        }

        console.log("\n====================================");
        console.log("Processing Policy:");
        console.log(policy.originalFileName);
        console.log("====================================\n");

        // Extract Text
        const extractedText = await extractText(

            policy.filePath

        );

        console.log(extractedText);

        // Status -> READY
        await Policy.findByIdAndUpdate(

            policyId,

            {

                status: "READY"

            }

        );

        console.log("\n✅ Policy Processed Successfully\n");

    } catch (error) {

        console.error(error);

        await Policy.findByIdAndUpdate(

            policyId,

            {

                status: "FAILED"

            }

        );

    }

};

export default processPolicy;