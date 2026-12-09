const db = require("../config/database.js");

const getMaintenance = async (req, res) => {
    try {
        const [result] = await db.promise().query(
            `SELECT
                m.*,
                u.full_name,
                u.user_code,
                u.role,
                t.toolname,
                t.tooltype,
                r.roomname,
                r.location,
                r.floor,
                CASE
                    WHEN m.maintenance_target = 'Thiết Bị'
                    THEN t.toolname
                    ELSE r.roomname
                END AS name
            FROM maintenances m
            LEFT JOIN users u ON m.user_id = u.user_id
            LEFT JOIN tools t ON m.tool_id = t.tool_id
            LEFT JOIN rooms r ON m.room_id = r.room_id`
        );

        res.json(result);
    }

    catch (err) {
        res.send(err.message);
    }
};

const addMaintenance = async (req, res) => {
    try {
        const {
            user_id,
            maintenance_target,
            tool_id,
            room_id,
            maintenance_type,
            description
        } = req.body; 

        let image = req.file ? `/uploads/${req.file.filename}` : null;

        if (!image) {
            if (maintenance_target === "Thiết Bị") {
                const [result] = await db.promise().query(
                    "SELECT image FROM tools WHERE tool_id = ?",
                    [tool_id]
                );

                image = result[0]?.image || null;
            }

            else {
                const [result] = await db.promise().query(
                    "SELECT image FROM rooms WHERE room_id = ?",
                    [room_id]
                );

                image = result[0]?.image || null;
            }
        }

        await db.promise().query(
            `INSERT INTO maintenances
            (user_id, maintenance_target, tool_id, room_id,
            maintenance_type, image, description)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                user_id,
                maintenance_target,
                tool_id || null,
                room_id,
                maintenance_type,
                image,
                description
            ]
        );

        res.json({ message: "Gửi Đề Xuất Bảo Trì Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};


const approveMaintenance = async (req, res) => {
    try {
        const { maintenance_id } = req.params;

        await db.promise().query(
            `UPDATE maintenances
            SET status = "Đã Duyệt"
            WHERE maintenance_id = ?`,
            [maintenance_id]
        );

        res.json({ message: "Duyệt Đề Xuất Bảo Trì Thành Công !" });
    }
    catch (err) {
        res.send(err.message);
    }
};


const deleteMaintenance = async (req, res) => {
    try {
        const { maintenance_id } = req.params;

        await db.promise().query(
            `DELETE FROM maintenances WHERE maintenance_id = ?`,
            [maintenance_id]
        );

        res.json({ message: "Xóa Đề Xuất Bảo Trì Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};

const rejectMaintenance = async (req, res) => {
    try {
        const { maintenance_id } = req.params;

        await db.promise().query(
            `UPDATE maintenances SET
            status = "Đã Từ Chối",
            rejection_time = NOW()
            WHERE maintenance_id = ?`,
            [maintenance_id]
        );

        res.json({ message: "Đã Từ Chối Đề Xuất Bảo Trì Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};

const updateMaintenance = async (req, res) => {
    try {
        const { maintenance_id } = req.params;
        const { status, progress_description, solution_description } = req.body;

        const image = req.file ? `/uploads/${req.file.filename}` : null;

        if (status === "Bảo Trì") {
            await db.promise().query(
                `UPDATE maintenances SET
                    status = ?, progress_description = ?, progress_image = COALESCE(?, progress_image), progress_time = NOW()
                WHERE maintenance_id = ?`,
                [status, progress_description, image, maintenance_id]
            );
        }

        else if (status === "Đã Hoàn Thành") {
            await db.promise().query(
                `UPDATE maintenances SET
                    status = ?, solution_description = ?, solution_image = COALESCE(?, solution_image), completion_time = NOW()
                WHERE maintenance_id = ?`,
                [status, solution_description, image, maintenance_id]
            );
        }

        res.json({ message: "Cập Nhật Tiến Độ Bảo Trì Thành Công !" });
    }

    catch (err) {
        res.send(err.message);
    }
};

module.exports = { getMaintenance, addMaintenance, approveMaintenance, deleteMaintenance, rejectMaintenance, updateMaintenance };