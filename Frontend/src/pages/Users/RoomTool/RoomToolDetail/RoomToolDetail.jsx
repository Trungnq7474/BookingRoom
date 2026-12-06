import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../../../contexts/AuthContext.js";
import DetailPage from "../../../../components/DetailPage/DetailPage.jsx";
import commonImages from "../../../../utils/commonImages.js";

function RoomToolDetail({ item, type, onClose }) {

    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const isRoom = type === "room";
    const isServer = item?.roomname?.includes("Server");
    const isTechnician = user?.role === "Nhân Viên Kỹ Thuật";

    const handleBooking = () => {
        navigate("/user/booking", {
            state: {
                type: isRoom ? item?.roomtype : "Thiết Bị",
                room_id: isRoom ? item?.room_id : "",
                tool_id: isRoom ? "" : item?.tool_id
            }
        });
    };

    const handleMaintenance = () => {
        navigate("/user/maintenance", {
            state: {
                type: isRoom ? item?.roomtype : "Thiết Bị",
                selectedRoom: item?.room_id,
                selectedTool: isRoom ? "" : item?.tool_id
            }
        });
    };

    return (
        <DetailPage
            image={
                item?.image?.startsWith("/uploads/")
                    ? `http://localhost:5000${item.image}`
                    : commonImages[item.image]
            }
            name={isRoom ? item?.roomname : item?.toolname}
            status={item?.status}
            statusIcon={item?.status === "Hoạt Động"
                ? "fa-solid fa-square-check"
                : "fa-solid fa-wrench"}
            statusClass={item?.status === "Hoạt Động"
                ? "active"
                : "maintenance"}
            onClose={onClose}
            onBooking={
                item?.status !== "Hoạt Động"
                    ? null
                    : isTechnician
                        ? handleMaintenance
                        : isRoom && isServer
                            ? null
                            : handleBooking
            }
            bookingText={
                isTechnician
                    ? "Đề Xuất Bảo Trì"
                    : "Đặt Lịch"
            }

            bookingIcon={
                isTechnician
                    ? "fa-solid fa-screwdriver-wrench"
                    : "fa-solid fa-calendar-check"
            }
        >

            <div className="detail-page-information-item">
                <i className="fa-solid fa-file-lines"></i>
                <div>
                    <label>Mô Tả:</label>
                    <p>{item?.description}</p>
                </div>
            </div>

            <div className="detail-page-information-item">
                <i className="fa-solid fa-location-dot"></i>
                <div>
                    <label>Vị Trí:</label>
                    <p>
                        {item?.roomname} - {item?.location} - {item?.floor}
                    </p>
                </div>
            </div>

            {isRoom ? (
                <div className="detail-page-information-item">
                    <i className="fa-solid fa-desktop"></i>
                    <div>
                        <label>Sức Chứa:</label>
                        <p>{item?.capacity} máy</p>
                    </div>
                </div>
            ) : (
                <div className="detail-page-information-item">
                    <i className="fa-solid fa-layer-group"></i>
                    <div>
                        <label>Thiết Bị:</label>
                        <p>{item?.tooltype}</p>
                    </div>
                </div>
            )}

        </DetailPage>
    );
}

export default RoomToolDetail;
