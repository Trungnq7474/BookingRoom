import { useContext } from "react";
import { AuthContext } from "../../../contexts/AuthContext.js";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import UserForm from "../../../components/UserForm/UserForm.jsx";
import useRooms from "../../../hooks/useRooms.js";
import useTools from "../../../hooks/useTools.js";
import useReport from "../../../hooks/useReport.js";
import { NotificationContext } from "../../../contexts/NotificationContext.js";

function Report() {
    const { user } = useContext(AuthContext);

    const { showNotification } = useContext(NotificationContext);

    const { rooms } = useRooms();
    const { tools } = useTools();

    const {
        type,
        setType,
        selectedRoom,
        setSelectedRoom,
        selectedTool,
        setSelectedTool,
        description,
        setDescription,
        image,
        setImage,
        addReports
    } = useReport();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !type ||
            !selectedRoom ||
            (type === "tool" && !selectedTool) ||
            !description.trim() ||
            !image
        ) {
            showNotification("Vui Lòng Nhập Đầy Đủ Thông Tin !", "error");
            return;
        }

        const formData = new FormData();

        formData.append("user_id", user.user_id);
        formData.append("room_id", selectedRoom);
        formData.append("tool_id", selectedTool);
        formData.append("description", description);
        formData.append("image", image);

        addReports(formData);
    };

    return (
        <div className="report-user">
            <PageTitle
                title="Báo Cáo Sự Cố"
                description="Gửi Báo Cáo Khi Gặp Sự Cố Về Phòng Hoặc Thiết Bị"
            />

            <UserForm
                title="Thông Tin Sự Cố"
                icon="fa-solid fa-triangle-exclamation"
                buttonText="Gửi Sự Cố"
                onSubmit={handleSubmit}
            >
                <div className="user-form-group">
                    <label>Loại Sự Cố</label>
                    <select
                        value={type}
                        onChange={(e) => {
                            setType(e.target.value);
                            setSelectedRoom("");
                            setSelectedTool("");
                        }}
                    >
                        <option value="" disabled>-- Chọn loại sự cố --</option>
                        <option value="room">Phòng</option>
                        <option value="tool">Thiết Bị</option>
                    </select>
                </div>

                {type === "room" ? (
                    <div className="user-form-group">
                        <label>Phòng Gặp Sự Cố</label>
                        <select
                            value={selectedRoom}
                            onChange={(e) => setSelectedRoom(e.target.value)}
                        >
                            <option value="" disabled>-- Chọn phòng --</option>

                            {rooms.map((room) => (
                                <option key={room.room_id} value={room.room_id}>
                                    {room.roomname}
                                </option>
                            ))}
                        </select>
                    </div>
                ) : type === "tool" ? (
                    <>
                        <div className="user-form-group">
                            <label>Thiết Bị Gặp Sự Cố</label>
                            <select
                                value={selectedTool}
                                onChange={(e) => setSelectedTool(e.target.value)}
                            >
                                <option value="" disabled>-- Chọn thiết bị --</option>

                                {tools.map((tool) => (
                                    <option key={tool.tool_id} value={tool.tool_id}>
                                        {tool.toolname}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="user-form-group">
                            <label>Phòng Thiết Bị Sự Cố</label>
                            <select
                                value={selectedRoom}
                                onChange={(e) => setSelectedRoom(e.target.value)}
                            >
                                <option value="" disabled>-- Chọn phòng --</option>

                                {rooms.map((room) => (
                                    <option key={room.room_id} value={room.room_id}>
                                        {room.roomname}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </>
                ) : ""}

                <div className="user-form-group user-form-full">
                    <label>Mô Tả Sự Cố</label>
                    <textarea
                        rows="5"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Mô tả tình trạng đang gặp phải..."
                    ></textarea>
                </div>

                <div className="user-form-group user-form-full">
                    <label>Hình Ảnh Minh Họa (Tối Đa 1 ảnh)</label>

                    <label className="user-upload-group">
                        <i className="fa-solid fa-cloud-arrow-up"></i>

                        <span>Chọn hình ảnh minh chứng</span>

                            <small>Hỗ trợ JPG, PNG,...</small>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImage(e.target.files[0])}
                            />
                    </label>
                </div>

            </UserForm>
        </div>
    );
}

export default Report;
