import axios from "axios";
import API from "./api.js";

export const loginUser = (data) => {
    return axios.post(`${API}/users/login`, data, {
        withCredentials: true
    });
};

export const getProfile = () => {
    return axios.get(`${API}/users/me`, {
        withCredentials: true
    });
};

export const logoutUser = () => {
    return axios.post(`${API}/users/logout`, {}, {
        withCredentials: true
    });
};