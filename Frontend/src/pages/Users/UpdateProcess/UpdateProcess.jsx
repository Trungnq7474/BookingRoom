import { useState } from "react";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import ProcessDetail from "./ProcessDetail/ProcessDetail.jsx";
import useDetail from "../../../hooks/useDetail.js";
import useIncidents from "../../../hooks/useIncidents.js";
import useMaintenances from "../../../hooks/useMaintenances.js";
import "./UpdateProcess.css";

function UpdateProcess() {

    const { incidents, updateIncidents } = useIncidents();
    const { maintenances, updateMaintenances } = useMaintenances();

    const {
        showDetail,
        setShowDetail,
        selectedDetail,
        setSelectedDetail
    } = useDetail();

    const [filter, setFilter] = useState("Sự Cố");

    const myIncidents = incidents.filter((item) =>
        ["Đã Tiếp Nhận", "Đang Thực Hiện", "Đã Hoàn Thành"].includes(item?.status)
    );

    const myMaintenances = maintenances.filter((item) =>
        ["Đã Duyệt", "Bảo Trì", "Đã Hoàn Thành"].includes(item?.status)
    );

    const allWorks = [
        ...myIncidents,
        ...myMaintenances
    ];

    const filterWorks = filter === "Sự Cố"
        ? allWorks.filter((item) => item?.incident_id)
        : allWorks.filter((item) => item?.maintenance_id);

    const handleView = (item) => {
        setSelectedDetail(item);
        setShowDetail(true);
    };

    return (
        <div className="process-work">

            <PageTitle
                title="Cập Nhật Tiến Độ"
                description="Theo Dõi, Cập Nhật Tiến Độ Kết Quả"
            />

            <div className="process-work-filter">

                <button
                    className={filter === "Sự Cố" ? "active" : ""}
                    onClick={() => setFilter("Sự Cố")}
                >
                    Sự Cố
                </button>

                <button
                    className={filter === "Bảo Trì" ? "active" : ""}
                    onClick={() => setFilter("Bảo Trì")}
                >
                    Bảo Trì
                </button>

            </div>

            <div className="process-work-list">

                {filterWorks.map((item) => {

                    const isMaintenance = !!item?.maintenance_id;

                    return (
                        <div
                            className="process-work-card"
                            key={
                                isMaintenance
                                    ? `maintenance-${item?.maintenance_id}`
                                    : `incident-${item?.incident_id}`
                            }
                            onClick={() => handleView(item)}
                        >

                            <div className="process-work-header">

                                <h2>
                                    {isMaintenance
                                        ? `Đề Xuất Bảo Trì #BT - 00${item?.maintenance_id}`
                                        : `Sự Cố #SC - 00${item?.incident_id}`
                                    }
                                </h2>

                                <span className={`process-work-status ${
                                    item?.status === "Đã Tiếp Nhận" || item?.status === "Đã Duyệt" ? "received" :
                                    item?.status === "Đang Thực Hiện" || item?.status === "Bảo Trì" ? "active" :
                                    item?.status === "Đã Hoàn Thành" ? "completed" : ""
                                }`}>

                                    <i className={`fa-solid ${
                                        item?.status === "Đã Tiếp Nhận" || item?.status === "Đã Duyệt" ? "fa-circle-check" :
                                        item?.status === "Đang Thực Hiện" ? "fa-gear" :
                                        item?.status === "Bảo Trì" ? "fa-wrench" :
                                        item?.status === "Đã Hoàn Thành" ? "fa-square-check" : ""
                                    }`}></i> {item?.status}

                                </span>

                            </div>

                            <h3>{item?.description}</h3>

                            <p>
                                <i className="fa-solid fa-location-dot"></i>
                                {item?.roomname} - {item?.location} - {item?.floor}
                            </p>

                            <p>
                                <i className="fa-solid fa-user"></i>
                                {isMaintenance
                                    ? `Người Đề Xuất: ${item?.full_name}`
                                    : `Người Báo Cáo: ${item?.full_name}`
                                }
                            </p>

                            <p>
                                <i className="fa-solid fa-calendar"></i>

                                {isMaintenance
                                    ? "Thời Gian Đề Xuất Bảo Trì: "
                                    : "Thời Gian Báo Cáo: "
                                }

                                {new Date(
                                    isMaintenance
                                        ? item?.proposal_time
                                        : item?.report_time
                                ).toLocaleString("vi-VN")}

                            </p>

                        </div>
                    );
                })}

            </div>

            {showDetail && selectedDetail && (
                <ProcessDetail
                    key={
                        selectedDetail?.maintenance_id
                            ? `maintenance-${selectedDetail.maintenance_id}`
                            : `incident-${selectedDetail?.incident_id}`
                    }
                    incident={selectedDetail}
                    onClose={() => setShowDetail(false)}
                    updateIncidents={updateIncidents}
                    updateMaintenances={updateMaintenances}
                />
            )}

        </div>
    );
}

export default UpdateProcess;
