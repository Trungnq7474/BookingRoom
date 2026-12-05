import { useState } from "react";
import "./History.css";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import useBookings from "../../../hooks/useBookings.js";

function History() {

    const { histories } = useBookings();
    console.log(histories.map((item) => item.type));

    const [filter, setFilter] = useState("Tất Cả");

    const filterHistories = filter === "Tất Cả"
        ? histories
        : histories.filter((history) => history.type === filter);

    return (
        <div className="history-container">

            <PageTitle
                title="Lịch Sử Đăng Ký"
                description="Theo dõi tất cả các lần đăng ký phòng và thiết bị."
            />

            <div className="history-filter">
                <button className={filter === "Tất Cả" ? "active" : ""} onClick={() => setFilter("Tất Cả")}>Tất Cả</button>
                <button className={filter === "Phòng Máy" ? "active" : ""} onClick={() => setFilter("Phòng Máy")}>Phòng Máy</button>
                <button className={filter === "Phòng Thư Viện" ? "active" : ""} onClick={() => setFilter("Phòng Thư Viện")}>Phòng Thư Viện</button>
                <button className={filter === "Thiết Bị" ? "active" : ""} onClick={() => setFilter("Thiết Bị")}>Thiết Bị</button>
            </div>

            <div className="history-list">

                {filterHistories.map((history) => (

                    <div className="history-card" key={history.booking_id}>

                        <div className="history-card-header">
                            <div>
                                <h2>{history?.name}</h2>
                                <span>{history?.type}</span>
                            </div>

                            <div className={`history-status ${
                                history?.status === "Chờ Duyệt" ? "pending" :
                                history?.status === "Đã Duyệt" ? "received" :
                                history?.status === "Đang Sử Dụng" ? "active" :
                                history?.status === "Đã Sử Dụng" ? "completed" : "rejected"
                            }`}>
                                {history?.status === "Chờ Duyệt" ? (
                                    <><i className="fa-solid fa-clock"></i> {history?.status}</>
                                ) : history?.status === "Đã Duyệt" ? (
                                    <><i className="fa-solid fa-circle-check"></i> {history?.status}</>
                                ) : history?.status === "Đang Sử Dụng" ? (
                                    <><i className="fa-solid fa-gear"></i> {history?.status}</>
                                ) : history?.status === "Đã Sử Dụng" ? (
                                    <><i className="fa-solid fa-square-check"></i> {history?.status}</>
                                ) : (
                                    <><i className="fa-solid fa-circle-xmark"></i> {history?.status}</>
                                )}
                            </div>
                        </div>

                        <div className="history-card-information">

                            <div className="history-info-item">
                                <i className="fa-solid fa-calendar"></i>
                                <div>
                                    <label>Ngày Đăng Ký</label>
                                    <p>{new Date (history?.register_time).toLocaleString("vi-VN")}</p>
                                </div>
                            </div>

                            <div className="history-info-item">
                                <i className="fa-solid fa-clock"></i>
                                <div>
                                    <label>Thời Gian Bắt Đầu</label>
                                    <p>{new Date (history?.start_time).toLocaleString("vi-VN")}</p>
                                </div>
                            </div>

                            <div className="history-info-item">
                                <i className="fa-solid fa-clock"></i>
                                <div>
                                    <label>Thời Gian Kết Thúc</label>
                                    <p>{new Date (history?.end_time).toLocaleString("vi-VN")}</p>
                                </div>
                            </div>

                            <div className="history-info-item">
                                <i className="fa-solid fa-location-dot"></i>
                                <div>
                                    <label>Vị Trí</label>
                                    <p>{history?.room_name} - {history?.location} - {history?.floor}</p>
                                </div>
                            </div>

                            <div className="history-info-item">
                                <i className="fa-solid fa-clipboard-list"></i>
                                <div>
                                    <label>Mục Đích Sử Dụng</label>
                                    <p>{history?.purpose}</p>
                                </div>
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default History;
