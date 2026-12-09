import { useContext } from "react";
import { NotificationContext } from "../../../../contexts/NotificationContext.js";
import DetailInformation from "../../../../components/DetailInformation/DetailInformation.jsx";
import commonImages from "../../../../utils/commonImages.js";
import useUpdateIncident from "../../../../hooks/useUpdateIncident.js";

function ProcessDetail({
    incident,
    onClose,
    updateIncidents,
    updateMaintenances
}) {

    const { showNotification } = useContext(NotificationContext);

    const isMaintenance = !!incident?.maintenance_id;

    const initialStatus = isMaintenance ? "Đã Duyệt" : "Đã Tiếp Nhận";

    const {
        status,
        setStatus,
        description,
        setDescription,
        image,
        setImage
    } = useUpdateIncident(incident?.status || initialStatus);

    const isProcessing = status === (isMaintenance ? "Bảo Trì" : "Đang Thực Hiện");
    const isCompleted = status === "Đã Hoàn Thành";

    const handleUpdate = async (e) => {
        e.preventDefault();

        const data = new FormData();

        data.append("status", status);

        if (isProcessing) {
            data.append("progress_description", description);
        }

        if (isCompleted) {
            data.append("solution_description", description);
        }

        if (image) {
            data.append("image", image);
        }

        if (isMaintenance) {
            await updateMaintenances(incident?.maintenance_id, data);
        } 
        
        else {
            await updateIncidents(incident?.incident_id, data);
        }

        showNotification("Cập Nhật Tiến Độ Thành Công !", "success");

        onClose();
    };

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
            statusIcon={
                incident?.status === "Đã Tiếp Nhận" || incident?.status === "Đã Duyệt"
                ? "fa-solid fa-circle-check"
                : incident?.status === "Đang Thực Hiện"
                ? "fa-solid fa-gear"
                : incident?.status === "Bảo Trì"
                ? "fa-solid fa-wrench"
                : incident?.status === "Đã Hoàn Thành"
                ? "fa-solid fa-square-check"
                : ""
            }
            
            statusClass={
                incident?.status === "Đã Tiếp Nhận" || incident?.status === "Đã Duyệt"
                ? "received"
                : incident?.status === "Đang Thực Hiện" || incident?.status === "Bảo Trì"
                ? "active"
                : incident?.status === "Đã Hoàn Thành"
                ? "completed"
                : ""
            }

            title={
                isMaintenance
                    ? "Thông Tin Đề Xuất Bảo Trì"
                    : "Thông Tin Sự Cố"
            }

            onClose={onClose}

            information={
                <>
                    <div className="detail-information-item">
                        <div>
                            <p className="sc">
                                {isMaintenance
                                    ? `#BT - 00${incident?.maintenance_id}`
                                    : `#SC - 00${incident?.incident_id}`
                                }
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
                        <i className={`fa-solid ${
                            isMaintenance
                                ? "fa-screwdriver-wrench"
                                : "fa-circle-exclamation"
                        }`}></i>

                        <div>
                            <label>
                                {isMaintenance ? "Loại Bảo Trì:" : "Loại Sự Cố:"}
                            </label>

                            <p>
                                {isMaintenance
                                    ? incident?.maintenance_type
                                    : incident?.tool_id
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
                                <b>
                                    {isMaintenance
                                        ? "Thời Gian Đề Xuất: "
                                        : "Thời Gian Báo Cáo: "
                                    }
                                </b>

                                {new Date(
                                    isMaintenance
                                        ? incident?.proposal_time
                                        : incident?.report_time
                                ).toLocaleString("vi-VN")}
                            </span>
                        </p>

                        <p>
                            <i className="fa-solid fa-message"></i>
                            <span>
                                <b>
                                    {isMaintenance
                                        ? "Lý Do Bảo Trì: "
                                        : "Mô Tả Sự Cố: "
                                    }
                                </b>

                                {incident?.description}
                            </span>
                        </p>

                    </div>

                </div>
            }

            extraContent={
                <form className="incident-update" onSubmit={handleUpdate}>

                    <h3>
                        Tiến Trình {isMaintenance ? "Bảo Trì" : "Xử Lý Sự Cố"}
                    </h3>

                    <div className="incident-progress">

                        <div className="incident-progress-step active">
                            <div className="incident-progress-circle">
                                <i className="fa-solid fa-check"></i>
                            </div>

                            <span>{initialStatus}</span>
                        </div>

                        <div className={`incident-progress-line ${
                            isProcessing || isCompleted ? "active" : ""
                        }`}></div>

                        <div className={`incident-progress-step ${
                            isProcessing || isCompleted ? "active" : ""
                        }`}>
                            <div className="incident-progress-circle">
                                <i className="fa-solid fa-check"></i>
                            </div>

                            <span>{isMaintenance ? "Bảo Trì" : "Đang Thực Hiện"}</span>
                        </div>

                        <div className={`incident-progress-line ${
                            isCompleted ? "active" : ""
                        }`}></div>

                        <div className={`incident-progress-step ${
                            isCompleted ? "active" : ""
                        }`}>
                            <div className="incident-progress-circle">
                                <i className="fa-solid fa-check"></i>
                            </div>

                            <span>Đã Hoàn Thành</span>
                        </div>

                    </div>

                    <div className="incident-update-divider"></div>

                    <h3>Cập Nhật Tiến Độ</h3>

                    <div className="incident-update-group">
                        <label>Trạng Thái Xử Lý</label>

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value={initialStatus}>
                                {initialStatus}
                            </option>

                            <option value={isMaintenance ? "Bảo Trì" : "Đang Thực Hiện"}>
                                {isMaintenance ? "Bảo Trì" : "Đang Thực Hiện"}
                            </option>

                            <option value="Đã Hoàn Thành">
                                Đã Hoàn Thành
                            </option>
                        </select>
                    </div>

                    <div className="incident-update-group">
                        <label>
                            {isCompleted
                                ? "Nội Dung Kết Quả Xử Lý"
                                : "Nội Dung Công Việc Đã Thực Hiện"
                            }
                        </label>

                        <textarea
                            rows="4"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Nhập nội dung công việc đã thực hiện..."
                        />
                    </div>

                    <div className="incident-update-group">
                        <label>
                            Hình Ảnh Kết Quả (Tối đa 1 ảnh, Nếu có)
                        </label>

                        <label className="incident-upload">
                            <i className="fa-solid fa-cloud-arrow-up"></i>

                            <span>
                                {image
                                    ? image?.name
                                    : "Chọn hình ảnh minh chứng"
                                }
                            </span>

                            <small>Hỗ trợ JPG, PNG,...</small>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImage(e.target.files[0])}
                            />
                        </label>
                    </div>

                    <div className="incident-update-actions">
                        <button
                            type="submit"
                            className="incident-update-button"
                        >
                            <i className="fa-solid fa-floppy-disk"></i>
                            Cập Nhật Tiến Độ
                        </button>
                    </div>

                </form>
            }
        />
    );
}

export default ProcessDetail;
