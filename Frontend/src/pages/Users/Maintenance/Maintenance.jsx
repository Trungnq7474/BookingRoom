import { useContext } from "react";
import { useLocation } from "react-router-dom";
import { AuthContext } from "../../../contexts/AuthContext.js";
import { NotificationContext } from "../../../contexts/NotificationContext.js";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import UserForm from "../../../components/UserForm/UserForm.jsx";
import useRooms from "../../../hooks/useRooms.js";
import useTools from "../../../hooks/useTools.js";
import useMaintenances from "../../../hooks/useMaintenances.js";

function Maintenance() {
    const { user } = useContext(AuthContext);

    const { showNotification } = useContext(NotificationContext);

    const location = useLocation();
    const maintenanceData = location.state;

    const { rooms } = useRooms();
    const { tools } = useTools();

    const {
        type, setType,
        selectedRoom, setSelectedRoom,
        selectedTool, setSelectedTool,
        maintenanceType, setMaintenanceType,
        reason, setReason,
        image, setImage,
        addMaintenances
        
    } = useMaintenances(maintenanceData);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !type ||
            !maintenanceType ||
            !selectedRoom ||
            (type === "Thiết Bị" && !selectedTool) ||
            !reason
        ) {
            showNotification("Vui Lòng Nhập Đầy Đủ Thông Tin !", "error");
            return;
        }

        const data = new FormData();

        data.append("user_id", user.user_id);
        data.append("maintenance_target", type);
        data.append("tool_id", selectedTool);
        data.append("room_id", selectedRoom);
        data.append("maintenance_type", maintenanceType);
        data.append("description", reason);

        if (image) {
            data.append("image", image);
        }

        addMaintenances(data);
    };

    return (
        <div className="maintenance-user">

            <PageTitle
                title="Đề Xuất Bảo Trì"
                description="Điền Form Thông Tin Để Đề Xuất Bảo Trì"
            />

            <UserForm
                title="Thông Tin Đề Xuất Bảo Trì"
                icon="fa-solid fa-wrench"
                buttonText="Gửi Đề Xuất"
                onSubmit={handleSubmit}
            >

                <div className="user-form-group">
                    <label>Loại Đối Tượng</label>
                    <select
                        value={type}
                        onChange={(e) => {
                            setType(e.target.value);
                            setSelectedRoom("");
                            setSelectedTool("");
                        }}
                    >
                        <option value="" disabled>-- Chọn loại đối tượng --</option>
                        <option value="Phòng Máy">Phòng Máy</option>
                        <option value="Phòng Thư Viện">Phòng Thư Viện</option>
                        <option value="Phòng Server">Phòng Server</option>
                        <option value="Thiết Bị">Thiết Bị</option>
                    </select>
                </div>

                <div className="user-form-group">
                    <label>Loại Bảo Trì</label>
                    <select
                        value={maintenanceType}
                        onChange={(e) => setMaintenanceType(e.target.value)}
                    >
                        <option value="" disabled>-- Chọn loại bảo trì --</option>
                        <option value="Bảo Trì Định Kỳ">Bảo Trì Định Kỳ</option>
                        <option value="Bảo Trì Đột Xuất">Bảo Trì Đột Xuất</option>
                    </select>
                </div>

                {type === "Phòng Máy" || type === "Phòng Thư Viện" || type === "Phòng Server" ? (
                    <div className="user-form-group">
                        <label>Phòng</label>
                        <select
                            value={selectedRoom}
                            onChange={(e) => setSelectedRoom(e.target.value)}
                        >
                            <option value="" disabled>-- Chọn phòng --</option>

                            {rooms
                                .filter((room) => room.roomtype === type && room.status === "Hoạt Động")
                                .map((room) => (
                                    <option key={room.room_id} value={room.room_id}>
                                        {room.roomname}
                                    </option>
                                ))}
                        </select>
                    </div>
                ) : type === "Thiết Bị" ? (
                    <>
                        <div className="user-form-group">
                            <label>Thiết Bị</label>
                            <select
                                value={selectedTool}
                                onChange={(e) => setSelectedTool(e.target.value)}
                            >
                                <option value="" disabled>-- Chọn thiết bị --</option>

                                {tools
                                    .filter((tool) => tool.status === "Hoạt Động")
                                    .map((tool) => (
                                        <option key={tool.tool_id} value={tool.tool_id}>
                                            {tool.toolname}
                                        </option>
                                    ))}
                            </select>
                        </div>

                        <div className="user-form-group">
                            <label>Phòng</label>
                            <select
                                value={selectedRoom}
                                onChange={(e) => setSelectedRoom(e.target.value)}
                            >
                                <option value="" disabled>-- Chọn phòng --</option>

                                {rooms
                                    .filter((room) => room.status === "Hoạt Động")
                                    .map((room) => (
                                        <option key={room.room_id} value={room.room_id}>
                                            {room.roomname}
                                        </option>
                                    ))}
                            </select>
                        </div>
                    </>
                ) : ""}

                <div className="user-form-group user-form-full">
                    <label>Lý Do Đề Xuất</label>
                    <textarea
                        rows="4"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Nhập tình trạng và lý do cần bảo trì..."
                    ></textarea>
                </div>

                <div className="user-form-group user-form-full">
                    <label>Hình Ảnh Minh Họa (Tối đa 1 ảnh, Nếu có)</label>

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

export default Maintenance;
