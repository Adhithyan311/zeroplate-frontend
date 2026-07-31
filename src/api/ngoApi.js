import api from "./api";

export const ngoLogin = async (email, password) => {
  const response = await api.post("/ngos/login", {
    email,
    password,
  });

  return response.data;
};

export const ngoRegister = async (ngoData) => {
  const response = await api.post("/ngos/register", ngoData);
  return response.data;
};