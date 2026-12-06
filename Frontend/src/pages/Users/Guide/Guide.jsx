import { useContext } from "react";
import { AuthContext } from "../../../contexts/AuthContext.js";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import "./Guide.css";

function Guide() {
    const { user } = useContext(AuthContext);

    return (
        <div className="guide-user">

            <PageTitle
                    title={
                        user?.role === "Nhân Viên Kỹ Thuật"
                            ? "Hướng Dẫn Sử Dụng"
                            : "Hướng Dẫn Sử Dụng"
                    }
                    description={
                        user?.role === "Nhân Viên Kỹ Thuật"
                            ? "Xem Hướng Dẫn Cách Tiếp Nhận Sự Cố Và Cập Nhật Tiến Độ."
                            : "Xem Hướng Đẫn Cách Đăng Ký Phòng Và Thiết Bị."
                    }
                />

            <div className="guide-container">

                {user?.role === "Nhân Viên Kỹ Thuật" ? (
                    <>
                        <div className="guide-section">

                            <div className="guide-icon">
                                <i className="fa-solid fa-screwdriver-wrench"></i>
                            </div>

                            <div className="guide-content">
                                <h2>1. Hướng Dẫn Xem Công Việc Và Tiếp Nhận Sự Cố</h2>

                                <p>
                                    Thực hiện các bước sau để xem công việc và tiếp nhận Sự Cố.
                                </p>

                                <div className="guide-steps">
                                    <p><strong>Bước 1:</strong> Truy cập mục Công Việc Sự Cố Kỹ Thuật.</p>
                                    <p><strong>Bước 2:</strong> Xem danh sách Sự Cố được phân công.</p>
                                    <p><strong>Bước 3:</strong> Chọn sự cố muốn xem chi tiết.</p>
                                    <p><strong>Bước 4:</strong> Kiểm tra thông tin và mô tả sự cố.</p>
                                    <p><strong>Bước 5:</strong> Tiếp nhận Sự Cố và thực hiện.</p>
                                </div>
                            </div>

                        </div>

                        <div className="guide-section">

                            <div className="guide-icon">
                                <i className="fa-solid fa-arrows-rotate"></i>
                            </div>

                            <div className="guide-content">
                                <h2>2. Hướng Dẫn Cập Nhật Tiến Độ Sự Cố</h2>

                                <p>
                                    Thực hiện các bước sau để cập nhật trạng thái Sự Cố trong quá trình thực hiện.
                                </p>

                                <div className="guide-steps">
                                    <p><strong>Bước 1:</strong> Truy cập mục Cập Nhật Tiến Độ Sự Cố.</p>
                                    <p><strong>Bước 2:</strong> Xem các Sự Cố đã tiếp nhận.</p>
                                    <p><strong>Bước 3:</strong> Chọn Sự Cố bất kỳ để cập nhật</p>
                                    <p><strong>Bước 4:</strong> Cập nhật tiến độ trong quá trình xử lý.</p>
                                    <p><strong>Bước 5:</strong> Chọn trạng thái hoàn thành sau khi khắc phục xong sự cố.</p>
                                </div>
                            </div>

                        </div>

                    </>
                ) : (
                    <>

                        <div className="guide-section">

                            <div className="guide-icon">
                                <i className="fa-solid fa-door-open"></i>
                            </div>

                            <div className="guide-content">
                                <h2>1. Hướng Dẫn Đăng Ký Phòng</h2>

                                <p>
                                    Thực hiện các bước sau để đăng ký sử dụng Phòng Máy
                                    hoặc Phòng Thư Viện.
                                </p>

                                <div className="guide-steps">
                                    <p><strong>Bước 1:</strong> Truy cập mục Đăng Ký Phòng Và Thiết Bị.</p>
                                    <p><strong>Bước 2:</strong> Chọn Phòng và Khu Vực muốn đăng ký.</p>
                                    <p><strong>Bước 3:</strong> Nhập mục đích sử dụng và thời gian đăng ký.</p>
                                    <p><strong>Bước 4:</strong> Kiểm tra thông tin và gửi đăng ký.</p>
                                    <p><strong>Bước 5:</strong> Theo dõi kết quả đăng ký trong mục Lịch Sử Đăng Ký.</p>
                                </div>
                            </div>

                        </div>

                        <div className="guide-section">

                            <div className="guide-icon">
                                <i className="fa-solid fa-computer"></i>
                            </div>

                            <div className="guide-content">
                                <h2>2. Hướng Dẫn Đăng Ký Thiết Bị</h2>

                                <p>
                                    Thực hiện các bước sau để đăng ký sử dụng Thiết Bị phục vụ học tập.
                                </p>

                                <div className="guide-steps">
                                    <p><strong>Bước 1:</strong> Truy cập mục Đăng Ký Phòng Và Thiết Bị.</p>
                                    <p><strong>Bước 2:</strong> Chọn Thiết Bị cần đăng ký.</p>
                                    <p><strong>Bước 3:</strong> Nhập mục đích sử dụng và thời gian đăng ký.</p>
                                    <p><strong>Bước 4:</strong> Kiểm tra thông tin và gửi đăng ký.</p>
                                    <p><strong>Bước 5:</strong> Theo dõi kết quả đăng ký trong mục Lịch Sử Đăng Ký.</p>
                                </div>
                            </div>

                        </div>

                    </>
                )}

            </div>
        </div>
    );
}

export default Guide;
