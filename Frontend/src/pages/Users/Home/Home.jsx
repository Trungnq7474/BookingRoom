import { Link } from "react-router-dom";
import "./Home.css";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";

function Home() {
    return (
        <div className="home-user">

           <PageTitle
                title="Chào Mừng Đến Với Booking Room"
                description="Hệ thống đăng ký phòng học và thiết bị"
            />
            
            <div className="home-user-features">

                <Link to="/user/roomtool" className="home-user-card">
                    <div className="home-user-icon">
                        <i className="fa-solid fa-clipboard-list"></i>
                    </div>
                    <h3>Xem Danh Sách Phòng Và Thiết Bị</h3>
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
                    <p>Xem lại các lịch đăng ký các phòng hoặc thiết bị.</p>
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

            </div>

        </div>
    );
}

export default Home;
