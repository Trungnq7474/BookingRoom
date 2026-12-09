import { useContext } from "react";
import { useLocation } from "react-router-dom";
import { AuthContext } from "../../../contexts/AuthContext.js";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import UserForm from "../../../components/UserForm/UserForm.jsx";
import useBookings from "../../../hooks/useBookings.js";
import useRooms from "../../../hooks/useRooms.js";
import useTools from "../../../hooks/useTools.js";
import { NotificationContext } from "../../../contexts/NotificationContext.js";

function Booking() {

    const { user } = useContext(AuthContext);

    const { showNotification } = useContext(NotificationContext);

    const { rooms } = useRooms();
    const { tools } = useTools();

    const location = useLocation();
    const bookingData = location.state;

    const {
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

    } = useBookings(bookingData);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !type ||
            ((type === "Phòng Máy" || type === "Phòng Thư Viện") && !selectedRoom) ||
            (type === "Thiết Bị" && !selectedTool) ||
            (type === "Phòng Máy" && user?.role === "Sinh Viên" && !studentCount) ||
            !bookingDate ||
            !selectedShift ||
            !purpose.trim()
        ) {
            showNotification("Vui Lòng Nhập Đầy Đủ Thông Tin !", "error");
            return;
        }

        const data = {
            user_id: user.user_id,
            type,
            room_id: selectedRoom || null,
            tool_id: selectedTool || null,
            student_count: studentCount || null,
            start_time: startTime,
            end_time: endTime,
            purpose: purpose
        };

        addBookings(data);
    };

    return (
        <div className="booking-user">
            <PageTitle
                title="Đăng Ký Phòng Và Thiết Bị"
                description="Đăng Ký Các Phòng Máy, Phòng Thư Viện Hoặc Các Thiết Bị"
            />

            <UserForm
                title="Thông Tin Đăng Ký"
                icon="fa-solid fa-clipboard-list"
                buttonText="Gửi Đăng Ký"
                onSubmit={handleSubmit}
            >
                <div className="user-form-group">
                    <label>Loại Đăng Ký</label>
                    <select
                        value={type}
                        onChange={(e) => {
                            setType(e.target.value);
                            setSelectedRoom("");
                            setSelectedTool("");
                            setStudentCount("");
                        }}
                    >
                        <option value="" disabled>-- Chọn loại đăng ký --</option>
                        <option value="Phòng Máy">Phòng Máy</option>
                        <option value="Phòng Thư Viện">Phòng Thư Viện</option>
                        <option value="Thiết Bị">Thiết Bị</option>
                    </select>
                </div>

                {type === "Phòng Máy" || type === "Phòng Thư Viện" ? (
                    <div className="user-form-group">
                        <label>Phòng</label>
                        <select
                            value={selectedRoom}
                            onChange={(e) => setSelectedRoom(e.target.value)}
                        >
                            <option value="" disabled>-- Chọn phòng --</option>

                            {rooms.filter((room) =>
                                room.status === "Hoạt Động" &&
                                (type === "Phòng Máy"
                                    ? room.roomtype === "Phòng Máy"
                                    : room.roomtype === "Phòng Thư Viện")
                            ).map((room) => (
                                <option key={room.room_id} value={room.room_id}>
                                    {room.roomname}
                                </option>
                            ))}
                        </select>
                    </div>
                ) : type === "Thiết Bị" ? (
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
                ) : ""}

                {type === "Thiết Bị" ? (
                    <div className="user-form-group">
                        <label>Phòng</label>
                        <input
                            type="text"
                            value={tools.length > 0 ? tools[0].roomname : ""}
                            readOnly
                        />
                    </div>
                ) : ""}

                {type === "Phòng Máy" && user?.role === "Sinh Viên" ? (
                    <div className="user-form-group">
                        <label>Số Lượng Sinh Viên</label>
                        <input
                            type="number"
                            min="10"
                            value={studentCount}
                            onChange={(e) => setStudentCount(e.target.value)}
                            placeholder="Tối thiểu 10 sinh viên"
                        />
                    </div>
                ) : ""}

                <div className="user-form-group">
                    <label>Ngày Đăng Ký</label>
                    <input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                    />
                </div>

                <div className="user-form-group">
                    <label>Ca Đăng Ký</label>
                    <select
                        value={selectedShift}
                        onChange={(e) => setSelectedShift(e.target.value)}
                    >
                        <option value="" disabled>-- Chọn ca --</option>
                        <option value="1">Ca 1 (06:45 - 09:25)</option>
                        <option value="2">Ca 2 (09:30 - 11:50)</option>
                        <option value="3">Ca 3 (12:10 - 14:50)</option>
                        <option value="4">Ca 4 (15:00 - 17:10)</option>
                    </select>
                </div>

                <div className="user-form-group user-form-full">
                    <label>Mục Đích Sử Dụng</label>
                    <textarea
                        rows="4"
                        value={purpose}
                        onChange={(e) => setPurpose(e.target.value)}
                        placeholder="Nhập mục đích sử dụng..."
                    ></textarea>
                </div>
            </UserForm>
        </div>
    );
}

export default Booking;
