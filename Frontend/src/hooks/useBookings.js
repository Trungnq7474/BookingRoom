import { useState, useEffect } from "react";
import { getBooking, addBooking, deleteBooking, approveBooking, rejectBooking,  getBookingHistory } from "../services/bookingsService.js";

function useBookings(bookingData) {

    const [bookings, setBookings] = useState([]);
    const [histories, setHistories] = useState([]);

    const [type, setType] = useState(bookingData?.type || "");
    const [selectedRoom, setSelectedRoom] = useState(bookingData?.room_id || "");
    const [selectedTool, setSelectedTool] = useState(bookingData?.tool_id || "");
    const [studentCount, setStudentCount] = useState("");
    const [bookingDate, setBookingDate] = useState("");
    const [selectedShift, setSelectedShift] = useState("");
    const [purpose, setPurpose] = useState("");

    const shifts = {
        1: ["06:45", "09:25"],
        2: ["09:30", "11:50"],
        3: ["12:10", "14:50"],
        4: ["15:00", "17:10"],
    };

    const startTime = bookingDate && selectedShift
        ? `${bookingDate} ${shifts[selectedShift][0]}`
        : "";

    const endTime = bookingDate && selectedShift
        ? `${bookingDate} ${shifts[selectedShift][1]}`
        : "";

    useEffect(() => {
        const getBookings = async () => {
            try {
                const res = await getBooking();
                setBookings(res.data);
            }
            catch (err) {
                console.log(err);
            }
        };

        const interval = setInterval(() => {
            getBookings();
        }, 100);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const getHistories = async () => {
            try {
                const res = await getBookingHistory();
                setHistories(res.data);
            }
            catch (err) {
                console.log(err);
            }
        };

        const interval = setInterval(() => {
            getHistories();
        }, 100);

        return () => clearInterval(interval);

    }, []);

    const addBookings = async (data) => {
        try {
            await addBooking(data);

            alert("Gửi Đăng Ký Thành Công !");

            setType("");
            setSelectedRoom("");
            setSelectedTool("");
            setStudentCount("");
            setBookingDate("");
            setSelectedShift("");
            setPurpose("");

            const res = await getBooking();
            setBookings(res.data);
        }
        catch (err) {
            console.log(err);
        }
    };

    const deleteBookings = async (booking_id) => {
        try {
            await deleteBooking(booking_id);

            const res = await getBooking();
            setBookings(res.data);
        }
        catch (err) {
            console.log(err);
        }
    };

    const approveBookings = async (booking_id) => {
        try {
            await approveBooking(booking_id);

            const res = await getBooking();
            setBookings(res.data);
        }
        catch (err) {
            console.log(err);
        }
    };

    const rejectBookings = async (booking_id) => {
        try {
            await rejectBooking(booking_id);

            const res = await getBooking();
            setBookings(res.data);
        }
        catch (err) {
            console.log(err);
        }
    };

    return {
        bookings,
        histories,
        type,
        setType,
        selectedRoom,
        setSelectedRoom,
        selectedTool,
        setSelectedTool,
        studentCount,
        setStudentCount,
        bookingDate,
        setBookingDate,
        selectedShift,
        setSelectedShift,
        startTime,
        endTime,
        purpose,
        setPurpose,
        addBookings,
        deleteBookings,
        approveBookings,
        rejectBookings
    };
}

export default useBookings;