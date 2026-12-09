const db = require("../config/database.js");

const getIncident = async (req, res) => {
    try {
        const [result] = await db.promise().query(
            `SELECT
                i.*,
                u.full_name,
                u.user_code,
                u.role,
                t.toolname,
                t.tooltype,
                r.roomname,
                r.roomtype,
                r.location,
                r.floor
            FROM incidents i
            LEFT JOIN users u ON i.user_id = u.user_id
            LEFT JOIN tools t ON i.tool_id = t.tool_id
            LEFT JOIN rooms r ON i.room_id = r.room_id`
        );

        res.json(result);
    } 

    catch (err) {
        res.send(err.message)
    }
};

const deleteIncident = async (req, res) => {
    try {
        const { incident_id } = req.params
        
        await db.promise().query(
            `DELETE FROM incidents WHERE incident_id = ?`,
            [incident_id]
        );

        res.json({ message: "Xóa Báo Cáo Sự Cố Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};

const assignIncident = async (req, res) => {
    try {
        const { incident_id } = req.params;
        const { employment } = req.body;

        await db.promise().query(
            `UPDATE incidents
            SET employment = ?, status = ?
            WHERE incident_id = ?`,
            [employment, "Chờ Tiếp Nhận", incident_id]
        );

        res.json({ message: "Phân Công Sự Cố Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};

const addIncident = async (req, res) => {
    try {
        const {
            user_id,
            room_id,
            tool_id,
            description
        } = req.body;

        const image = req.file ? `/uploads/${req.file.filename}` : null;

        await db.promise().query(
            `INSERT INTO incidents
            (user_id, room_id, tool_id, employment, report_time, description, image, status)
            VALUES (?, ?, ?, ?, NOW(), ?, ?, ?)`,
            [
                user_id,
                room_id,
                tool_id || null,
                null,
                description,
                image,
                "Chờ Phân Công"
            ]
        );

        res.json({ message: "Gửi Báo Cáo Sự Cố Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};

const receiveIncident = async (req, res) => {
    try {
        const { incident_id } = req.params;
        
        await db.promise().query(
            `UPDATE incidents
            SET status = "Đã Tiếp Nhận"
            WHERE incident_id = ?`,
            [incident_id]
        );

        res.json({ message: "Tiếp Nhận Sự Cố Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};

const updateIncident = async (req, res) => {
    try {
        const { incident_id } = req.params;
        
        const { status, process_description, solution_description } = req.body;

        const image = req.file ? `/uploads/${req.file.filename}` : null;

        if(status === "Đang Thực Hiện") {
            await db.promise().query(
                `UPDATE incidents
                SET status = ?, progress_description = ?, progress_image = COALESCE(?, progress_image), progress_time = NOW()
                WHERE incident_id = ?`,
                [status, process_description, image, incident_id]
            );

            return res.json({
                message: "Cập Nhật Quá Trình Thực Hiện Thành Công !"
            });
        }

        if(status === "Đã Hoàn Thành") {
             await db.promise().query(
                `UPDATE incidents
                SET
                    status = ?,
                    solution_description = ?,
                    solution_image = COALESCE(?, solution_image),
                    completion_time = NOW()
                WHERE incident_id = ?`,
                [status, solution_description, image, incident_id]
            );

            return res.json({
                message: "Hoàn Thành Xử Lý Sự Cố Thành Công !"
            });
        } 
    }

    catch (err) {
        res.send(err.message);
    }
}; 

module.exports = { getIncident, deleteIncident, assignIncident, addIncident, receiveIncident, updateIncident };