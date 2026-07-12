import mammoth from "mammoth";

const extractText = async (filePath) => {

    const result = await mammoth.extractRawText({

        path: filePath

    });

    return result.value;

};

export default extractText;