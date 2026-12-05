import axios from "axios";
import API from "./api.js";

export const loginUser = (data) => {
    return axios.post(`${API}/users/login`, data, {
        withCredentials: true
    });
};

export const getProfile = () => {
    return axios.get(`${API}/users/profile`, {
        withCredentials: true
    });
};

export const editProfile = (user) => {
    return axios.put(`${API}/users/profile`, user, {
        withCredentials: true
    });
};

export const logoutUser = () => {
    return axios.post(`${API}/users/logout`, {}, {
        withCredentials: true
    });
};