import { useContext } from "react";
import { AuthContext } from "../../../contexts/AuthContext.js";
import { NotificationContext } from "../../../contexts/NotificationContext.js";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import IncidentDetail from "../Incident/IncidentDetail/IncidentDetail.jsx";
import useDetail from "../../../hooks/useDetail.js";
import useIncidents from "../../../hooks/useIncidents.js";
import "../Incident/Incident.css";

function ReceiveIncident() {

    const { user } = useContext(AuthContext);
    const { showNotification } = useContext(NotificationContext);

    const { incidents, receiveIncidents } = useIncidents();

    const {
        showDetail,
        setShowDetail,
        selectedDetail,
        setSelectedDetail
    } = useDetail();

    const myIncidents = incidents.filter((item) =>
        Number(item?.employment) === Number(user?.user_id) &&
        item?.status === "Chờ Tiếp Nhận"
    );

    const handleView = (item) => {
        setSelectedDetail(item);
        setShowDetail(true);
    };

    const handleReceive = async (incident_id) => {
        await receiveIncidents(incident_id);

        showNotification("Tiếp Nhận Sự Cố Thành Công !", "success");
    };

    return (
        <div className="incident-work">

            <PageTitle
                title="Công Việc Sự Cố Kỹ Thuật"
                description="Xem Và Tiếp Nhận Các Công Việc Sự Cố Được Phân Công"
            />

            <div className="incident-work-list">

                {myIncidents.map((item) => (

                    <div
                        className="incident-work-card"
                        key={item?.incident_id}
                        onClick={() => handleView(item)}
                    >

                        <div className="incident-work-header">

                            <h2>
                                Sự Cố #SC - 00{item?.incident_id}
                            </h2>

                            <span className="incident-work-status pendingg">
                                <i className="fa-solid fa-business-time"></i> {item?.status}
                            </span>

                        </div>

                        <h3>{item?.description}</h3>

                        <p>
                            <i className="fa-solid fa-location-dot"></i>
                            {item?.roomname} - {item?.location} - {item?.floor}
                        </p>

                        <p>
                            <i className="fa-solid fa-user"></i>
                            Người Báo Cáo: {item?.full_name}
                        </p>

                        <p>
                            <i className="fa-solid fa-calendar"></i>
                            Thời Gian Báo Cáo: {new Date(item?.report_time).toLocaleString("vi-VN")}
                        </p>

                        <div className="incident-work-actions">

                            <button
                                className="incident-receive-btn"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    handleReceive(item?.incident_id);
                                }}
                            >
                                Tiếp Nhận
                            </button>

                        </div>

                    </div>

                ))}

            </div>

            {showDetail && selectedDetail && (
                <IncidentDetail
                    incident={selectedDetail}
                    onClose={() => setShowDetail(false)}
                />
            )}

        </div>
    );
}

export default ReceiveIncident;
