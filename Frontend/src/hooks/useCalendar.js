import { useState, useEffect } from "react";
import { getBookingHistory } from "../services/bookingsService";

function useCalendar() {
    const [bookings, setBookings] = useState([]);

    const [currentDate, setCurrentDate] = useState(new Date());

    useEffect(() => {
        const getBookings = async () => {
            try {
                const res = await getBookingHistory();
                setBookings(res.data);
            }

            catch (err) {
                console.log(err);
            }
        };

        getBookings();

        const inteval = setInterval(() => {
            getBookings();
        }, 100);

        return () => clearInterval(inteval);
    }, []);

    const changeMonth = (value) => {
        setCurrentDate(new Date(
            currentDate.getFullYear(),
            currentDate.getMonth() + value,
            1
        ));
    };

    return { bookings, currentDate, changeMonth };
}; 

export default useCalendar;