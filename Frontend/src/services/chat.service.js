import api from "../api/axios";

export const sendMessage = async (slug, message) => {

    const response = await api.post(

        `/chat/${slug}`,

        {

            message

        }

    );

    return response.data;

};