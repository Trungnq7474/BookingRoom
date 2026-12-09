import axios from "axios";
import API from "./api.js";

export const getIncident = () => {
    return axios.get(`${API}/incidents`);
};

export const deleteIncident = (incident_id) => {
    return axios.delete(`${API}/incidents/${incident_id}`);
};

export const assignIncident = (incident_id, employment) => {
    return axios.put(`${API}/incidents/${incident_id}`, {
        employment
    });
};

export const addIncident = (data) => {
    return axios.post(`${API}/incidents`, data);
};

export const receiveIncident = (incident_id) => {
    return axios.put(`${API}/incidents/${incident_id}/receive`);
};

export const updateIncident = (incident_id, data) => {
    return axios.put(`${API}/incidents/${incident_id}/update`, data);
};