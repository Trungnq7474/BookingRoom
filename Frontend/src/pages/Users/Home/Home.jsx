import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../../contexts/AuthContext.js";
import "./Home.css";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";

function Home() {

    const { user } = useContext(AuthContext);

    return (
        <div className="home-user">

            <PageTitle
                title={
                    user?.role === "Nhân Viên Kỹ Thuật"
                        ? "Chào Mừng Nhân Viên Kỹ Thuật"
                        : "Chào Mừng Đến Với Booking-Rooms-Tools"
                }
                description={
                    user?.role === "Nhân Viên Kỹ Thuật"
                        ? "Hệ Thống Quản Lý Công Việc Sự Cố, Sửa Chữa Và Bảo Trì."
                        : "Hệ Thống Đăng Ký Phòng Học Và Thiết Bị."
                }
            />

            <div className="home-user-features">

                {user?.role !== "Nhân Viên Kỹ Thuật" ? (
                    <>
                        <Link to="/user/roomtool" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-clipboard-list"></i>
                            </div>
                            <h3>Danh Sách Phòng Và Thiết Bị</h3>
                            <p>Xem chi tiết danh sách các phòng và thiết bị.</p>
                        </Link>

                        <Link to="/user/booking" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-computer"></i>
                            </div>
                            <h3>Đăng Ký Phòng Và Thiết Bị</h3>
                            <p>Đăng ký các phòng máy, phòng thư viện hoặc các thiết bị.</p>
                        </Link>

                        <Link to="/user/history" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-book-bookmark"></i>
                            </div>
                            <h3>Lịch Sử Đăng Ký</h3>
                            <p>Xem lại lịch đăng ký phòng hoặc thiết bị.</p>
                        </Link>

                        <Link to="/user/report" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-triangle-exclamation"></i>
                            </div>
                            <h3>Báo Cáo Sự Cố</h3>
                            <p>Gửi báo cáo khi gặp sự cố về phòng hoặc thiết bị.</p>
                        </Link>

                        <Link to="/user/guide" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-book-open"></i>
                            </div>
                            <h3>Hướng Dẫn Sử Dụng</h3>
                            <p>Xem hướng dẫn cách đăng ký phòng và thiết bị.</p>
                        </Link>
                    </>
                ) : (
                    <>
                        <Link to="/user/roomtool" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-clipboard-list"></i>
                            </div>
                            <h3>Danh Sách Phòng Và Thiết Bị, Bảo Trì</h3>
                            <p>Xem chi tiết danh sách các phòng và thiết bị, bảo trì.</p>
                        </Link>

                        <Link to="/user/technician" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-toolbox"></i>
                            </div>
                            <h3>Công Việc Sự Cố Kỹ Thuật</h3>
                            <p>Xem và tiếp nhận các công việc sự cố được phân công.</p>
                        </Link>

                        <Link to="/user/calendar" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-rotate"></i>
                            </div>
                            <h3>Cập Nhật Tiến Độ Sự Cố</h3>
                            <p>Theo dõi, cập nhật tiến độ kết quả.</p>
                        </Link>

                        <Link to="/user/report" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-triangle-exclamation"></i>
                            </div>
                            <h3>Báo Cáo Sự Cố</h3>
                            <p>Gửi báo cáo khi gặp sự cố về phòng hoặc thiết bị.</p>
                        </Link>

                        <Link to="/user/calendar" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-book-bookmark"></i>
                            </div>
                            <h3>Lịch Sử Sửa Chữa Và Bảo Trì</h3>
                            <p>Xem lại các hoạt động sửa chữa và bảo trì.</p>
                        </Link>

                        <Link to="/user/maintenance" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-screwdriver-wrench"></i>
                            </div>
                            <h3>Đề Xuất Bảo Trì</h3>
                            <p>Điền form thông tin để đề xuất bảo trì.</p>
                        </Link>

                        <Link to="/user/guide" className="home-user-card">
                            <div className="home-user-icon">
                                <i className="fa-solid fa-book-open"></i>
                            </div>
                            <h3>Hướng Dẫn Sử Dụng</h3>
                            <p>Xem hướng dẫn cách tiếp nhận sự cố và cập nhật tiến độ.</p>
                        </Link>
                    </>
                )}

            </div>
        </div>
    );
}

export default Home;
