import api from "../api/axios";

export const setupWorkspace = async (data) => {

    const response = await api.post(
        "/workspace/setup",
        data
    );

    return response.data;

};

export const getWorkspace = async () => {

    const response = await api.get(
        "/workspace"
    );

    return response.data;

};

export const updateWorkspace = async (data) => {

    const response = await api.put(
        "/workspace",
        data
    );

    return response.data;

};