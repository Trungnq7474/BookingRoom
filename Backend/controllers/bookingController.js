const db = require("../config/database.js");

const getBooking = async (req, res) => {
    try {
        await db.promise().query(
            `UPDATE bookings SET
                status = "Đang Sử Dụng"
            WHERE status = "Đã Duyệt"
            AND start_time <= NOW()
            AND end_time > NOW()`
        );

        await db.promise().query(
            `UPDATE bookings SET
                status = "Đã Sử Dụng"
            WHERE status = "Đang Sử Dụng"
            AND end_time <= NOW()`
        );

        const [result] = await db.promise().query(
            `SELECT 
                b.*,
                u.full_name,
                u.user_code,
                u.role,

                CASE
                    WHEN b.tool_id IS NOT NULL THEN t.toolname
                    ELSE r.roomname
                END AS name,

                CASE
                    WHEN b.tool_id IS NOT NULL THEN t.roomname
                    ELSE r.roomname
                END AS room_name,

                CASE
                    WHEN b.tool_id IS NOT NULL THEN t.location
                    ELSE r.location
                END AS location,

                CASE
                    WHEN b.tool_id IS NOT NULL THEN t.floor
                    ELSE r.floor
                END AS floor,

                CASE 
                    WHEN b.tool_id IS NOT NULL THEN t.image
                    ELSE r.image
                END AS booking_image
                
            FROM bookings b
            LEFT JOIN users u ON b.user_id = u.user_id
            LEFT JOIN rooms r ON b.room_id = r.room_id
            LEFT JOIN tools t ON b.tool_id = t.tool_id`
        );

        res.json(result);
    }

    catch (err) {
        res.send(err.message);
    }
};

const addBooking = async (req, res) => {
    try {
        const { user_id, room_id, tool_id, type, start_time, end_time, student_count, purpose } = req.body;

        let image = "";

        if(type === "Thiết Bị") {
            const [result] = await db.promise().query(
                `SELECT image FROM tools WHERE tool_id = ?`,
                [tool_id]
            );

            image = result[0].image;
        }

        else {
            const [result] = await db.promise().query(
                "SELECT image FROM rooms WHERE room_id = ?",
                [room_id]
            );

            image = result[0].image;
        }

        await db.promise().query(
            `INSERT INTO bookings
            (user_id, room_id, tool_id, type, image,start_time, end_time, student_count, purpose, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [user_id, room_id, tool_id, type, image, start_time, end_time, student_count, purpose, "Chờ Duyệt"]
        );

        res.json({ message: "Đăng Ký Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};

const deleteBooking = async (req, res) => {
    try {
        const { booking_id } = req.params
        
        await db.promise().query(
            `DELETE FROM bookings WHERE booking_id = ?`,
            [booking_id]
        );

        res.json({ message: "Xóa Lịch Đăng Ký Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};

const approveBooking = async (req, res) => {
    try {
        const { booking_id } = req.params;

        await db.promise().query(
            `UPDATE bookings SET
            status = "Đã Duyệt"
            WHERE booking_id = ?`,
            [booking_id]
        );

        res.json({ message: "Duyệt Đăng Ký Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};

const rejectBooking = async (req, res) => {
    try {
        const { booking_id } = req.params;

        await db.promise().query(
            `UPDATE bookings SET
            status = "Đã Từ Chối",
            rejection_time = NOW()
            WHERE booking_id = ?`,
            [booking_id]
        );

        res.json({ message: "Đã Từ Chối Đăng Ký Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};

const getBookingHistory = async (req, res) => {
    try {
        const [result] = await db.promise().query(
            `SELECT
                b.*,

                CASE
                    WHEN b.tool_id IS NOT NULL THEN t.toolname
                    ELSE r.roomname
                END AS name,

                CASE
                    WHEN b.tool_id IS NOT NULL THEN t.roomname
                    ELSE r.roomname
                END AS room_name,

                CASE
                    WHEN b.tool_id IS NOT NULL THEN t.tooltype
                    ELSE r.roomtype
                END AS type,


                CASE
                    WHEN b.tool_id IS NOT NULL THEN t.location
                    ELSE r.location
                END AS location,

                CASE
                    WHEN b.tool_id IS NOT NULL THEN t.floor
                    ELSE r.floor
                END AS floor

            FROM bookings b
            LEFT JOIN rooms r ON b.room_id = r.room_id
            LEFT JOIN tools t ON b.tool_id = t.tool_id

            WHERE b.user_id = ?`,
            [req.user_id]
        );

        res.json(result);
    }
    catch (err) {
        res.send(err.message);
    }
};

module.exports = { getBooking, addBooking, deleteBooking, approveBooking, rejectBooking, getBookingHistory };