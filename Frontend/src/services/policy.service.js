import api from "../api/axios";

export const getPolicies = async () => {
  const response = await api.get("/policies");

  return response.data;
};

export const uploadPolicy = async (formData) => {
  const response = await api.post(
    "/policies/upload",

    formData,

    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
};
