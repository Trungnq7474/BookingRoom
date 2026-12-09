import DetailInformation from "../../../../components/DetailInformation/DetailInformation.jsx";
import commonImages from "../../../../utils/commonImages.js";

function IncidentDetail({ incident, onClose }) {

    return (
        <DetailInformation
            image={
                incident?.image?.startsWith("/uploads/")
                    ? `http://localhost:5000${incident.image}`
                    : commonImages[incident?.image]
            }

            name={
                incident?.tool_id
                    ? incident?.toolname
                    : incident?.roomname
            }

            status={incident?.status}
            statusIcon="fa-solid fa-business-time"
            statusClass="pendingg"

            title="Thông Tin Sự Cố"

            onClose={onClose}

            information={
                <>
                    <div className="detail-information-item">
                        <div>
                            <p className="sc">
                                #SC - 00{incident?.incident_id}
                            </p>
                        </div>
                    </div>

                    <div className="detail-information-item">
                        <i className="fa-solid fa-location-dot"></i>

                        <div>
                            <label>
                                {incident?.roomname} - {incident?.location} - {incident?.floor}
                            </label>
                        </div>
                    </div>

                    <div className="detail-information-item">
                        <i className="fa-solid fa-circle-exclamation"></i>

                        <div>
                            <label>Loại Sự Cố:</label>

                            <p>
                                {incident?.tool_id
                                    ? incident?.tooltype
                                    : incident?.roomtype
                                }
                            </p>
                        </div>
                    </div>
                </>
            }

            registration={
                <div className="detail-information-registration-content">

                    <div className="detail-information-column">

                        <p>
                            <i className="fa-solid fa-user-check"></i>

                            <span>
                                <b>Họ Và Tên:</b> {incident?.full_name}
                            </span>
                        </p>

                        <p>
                            <i className="fa-solid fa-id-card"></i>

                            <span>
                                <b>Vai Trò: </b>

                                <strong className={
                                    incident?.role === "Sinh Viên"
                                        ? "common-student"
                                        : incident?.role === "Giảng Viên"
                                            ? "common-teacher"
                                            : "common-technician"
                                }>
                                    {incident?.role}
                                </strong>
                            </span>
                        </p>

                        <p>
                            <i className="fa-solid fa-credit-card"></i>

                            <span>
                                <b>Mã Số:</b> {incident?.user_code}
                            </span>
                        </p>

                    </div>

                    <div className="detail-information-column">

                        <p>
                            <i className="fa-solid fa-calendar"></i>

                            <span>
                                <b>Thời Gian Báo Cáo: </b>
                                {new Date(incident?.report_time).toLocaleString("vi-VN")}
                            </span>
                        </p>

                        <p>
                            <i className="fa-solid fa-message"></i>

                            <span>
                                <b>Mô Tả Sự Cố: </b>
                                {incident?.description}
                            </span>
                        </p>

                    </div>

                </div>
            }
        />
    );
}

export default IncidentDetail;
