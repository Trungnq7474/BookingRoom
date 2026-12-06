import { useState, useContext } from "react";
import { AuthContext } from "../../../contexts/AuthContext.js";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import RoomToolDetail from "./RoomToolDetail/RoomToolDetail.jsx";
import "./RoomTool.css";
import useDetail from "../../../hooks/useDetail.js";
import useRooms from "../../../hooks/useRooms.js";
import useTools from "../../../hooks/useTools.js";
import commonImages from "../../../utils/commonImages.js";

function RoomTool() {

    const { user } = useContext(AuthContext);

    const { showDetail, setShowDetail, selectedDetail, setSelectedDetail } = useDetail();

    const { rooms } = useRooms();
    const { tools } = useTools();

    const [selectedType, setSelectedType] = useState("");

    const handleShowDetail = (item, type) => {
        setSelectedDetail(item);
        setSelectedType(type);
        setShowDetail(true);
    };

    return (
        <>
            <div className="room-tool-user">

                <PageTitle
                    title={
                        user?.role === "Nhân Viên Kỹ Thuật"
                            ? "Danh Sách Phòng Và Thiết Bị, Bảo Trì"
                            : "Danh Sách Phòng Và Thiết Bị"
                    }
                    description={
                        user?.role === "Nhân Viên Kỹ Thuật"
                            ? "Xem Chi Tiết Danh Sách Các Phòng Và Thiết Bị, Bảo Trì."
                            : "Xem Chi Tiết Danh Sách Các Phòng Và Thiết Bị."
                    }
                />

                <div className="room-tool-section">

                    <div className="room-tool-heading">
                        <i className="fa-solid fa-door-open"></i>
                        <h2>Danh Sách Phòng</h2>
                    </div>

                    <div className="room-tool-list">

                        {rooms.map((room) => (

                            <div
                                className="room-tool-card"
                                key={room?.room_id}
                                onClick={() => handleShowDetail(room, "room")}
                            >

                                <div className="room-tool-image">
                                    {room.image ? (
                                        <img
                                            src={
                                                room.image.startsWith("/uploads/")
                                                    ? `http://localhost:5000${room.image}`
                                                    : commonImages[room.image]
                                            }
                                            alt="Ảnh"
                                        />
                                    ) : ""}
                                </div>

                                <div className="room-tool-info">

                                    <h3>{room?.roomname}</h3>

                                    <p>
                                        <i className="fa-solid fa-location-dot"></i>
                                        {room?.roomname} - {room?.location} - {room?.floor}
                                    </p>

                                    <p>
                                        <i className="fa-solid fa-desktop"></i>
                                        Sức chứa: {room?.capacity} máy
                                    </p>

                                    <span className={`room-tool-status ${room?.status === "Hoạt Động" ? "active" : "maintenance"}`}>
                                        {room?.status === "Hoạt Động" ? (
                                            <><i className="fa-solid fa-square-check"></i> {room?.status}</>
                                        ) : (
                                            <><i className="fa-solid fa-wrench"></i> {room?.status}</>
                                        )}
                                    </span>

                                </div>
                            </div>

                        ))}

                    </div>
                </div>

                <div className="room-tool-section">

                    <div className="room-tool-heading">
                        <i className="fa-solid fa-laptop"></i>
                        <h2>Danh Sách Thiết Bị</h2>
                    </div>

                    <div className="room-tool-list">

                        {tools.map((tool) => (

                            <div
                                className="room-tool-card"
                                key={tool?.tool_id}
                                onClick={() => handleShowDetail(tool, "tool")}
                            >

                                <div className="room-tool-image">
                                    {tool?.image ? (
                                        <img
                                            src={
                                                tool.image.startsWith("/uploads/")
                                                    ? `http://localhost:5000${tool.image}`
                                                    : commonImages[tool.image]
                                            }
                                            alt="Ảnh"
                                        />
                                    ) : ""}
                                </div>

                                <div className="room-tool-info">

                                    <h3>{tool?.toolname}</h3>

                                    <p>
                                        <i className="fa-solid fa-location-dot"></i>
                                        {tool?.roomname} - {tool?.location} - {tool?.floor}
                                    </p>

                                    <p>
                                        <i className="fa-solid fa-layer-group"></i>
                                        Loại Thiết Bị: {tool?.tooltype}
                                    </p>

                                    <span className={`room-tool-status ${tool?.status === "Hoạt Động" ? "active" : "maintenance"}`}>
                                        {tool?.status === "Hoạt Động" ? (
                                            <><i className="fa-solid fa-square-check"></i> {tool?.status}</>
                                        ) : (
                                            <><i className="fa-solid fa-wrench"></i> {tool?.status}</>
                                        )}
                                    </span>

                                </div>
                            </div>

                        ))}

                    </div>
                </div>

            </div>

            {showDetail && selectedDetail ? (
                <RoomToolDetail
                    item={selectedDetail}
                    type={selectedType}
                    onClose={() => setShowDetail(false)}
                />
            ) : ""}

        </>
    );
}

export default RoomTool;
