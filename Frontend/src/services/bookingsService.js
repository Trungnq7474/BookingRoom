import axios from "axios";
import API from "./api.js";

export const getBooking = () => {
    return axios.get(`${API}/bookings`);
};

export const addBooking = (data) => {
    return axios.post(`${API}/bookings`, data);
};

export const deleteBooking = (booking_id) => {
    return axios.delete(`${API}/bookings/${booking_id}`);
};

export const approveBooking = (booking_id) => {
    return axios.put(`${API}/bookings/${booking_id}`, {
        status: "Đã Duyệt"
    });
};

export const rejectBooking = (booking_id) => {
    return axios.put(`${API}/bookings/${booking_id}/reject`);
};

export const getBookingHistory = () => {
    return axios.get(`${API}/bookings/history`, {
        withCredentials: true
    });
};