import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const splitter = new RecursiveCharacterTextSplitter({

    chunkSize: 800,

    chunkOverlap: 150,

});

const chunkText = async (text) => {

    return await splitter.createDocuments([text]);

};

export default chunkText;