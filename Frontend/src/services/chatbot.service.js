import api from "../api/axios";

export const getChatbot = async (slug) => {

    const response = await api.get(
        `/chatbot/${slug}`
    );

    return response.data;

};