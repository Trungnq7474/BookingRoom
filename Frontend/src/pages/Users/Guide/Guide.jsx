import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import "./Guide.css";

function Guide() {
    return (
        <div className="guide-user">

            <PageTitle
                title="Hướng Dẫn Sử Dụng"
                description="Hướng dẫn cách đăng ký phòng và thiết bị."
            />

            <div className="guide-container">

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

            </div>
        </div>
    )
}

export default Guide;
