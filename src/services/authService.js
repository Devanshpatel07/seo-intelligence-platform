import api from "./api";

export const registerUser = async (userData) => {
    const response = await api.post("/auth/register", userData);

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify({
        name: response.data.name,
        email: response.data.email
    }));

    return response.data;
};

export const loginUser = async (credential) => {
    const response = await api.post("/auth/login", credential);

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify({
        name: response.data.name,
        email: response.data.email
    }));

    return response.data;
};

export const logoutUser = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};