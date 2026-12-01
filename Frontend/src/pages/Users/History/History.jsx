import "./History.css";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";

function History() {
    return (
        <div className="history-container">

            <PageTitle
                title="Lịch Sử Đăng Ký"
                description="Theo dõi tất cả các lần đăng ký phòng và thiết bị."
            />

            {/* Bộ lọc */}
            <div className="history-filter">
                <button className="active">Tất Cả</button>
                <button>Phòng Máy</button>
                <button>Phòng Thư Viện</button>
                <button>Thiết Bị</button>
            </div>

            {/* Danh sách lịch sử */}
            <div className="history-list">

                {/* Đăng ký 1 */}
                <div className="history-card">

                    <div className="history-card-header">
                        <div>
                            <h2>Phòng Máy H003</h2>
                            <span>Phòng Máy</span>
                        </div>

                        <span className="history-status waiting">
                            Chờ Duyệt
                        </span>
                    </div>

                    <div className="history-card-information">

                        <div className="history-info-item">
                            <i className="fa-solid fa-calendar"></i>
                            <div>
                                <label>Ngày Đăng Ký</label>
                                <p>28/11/2026</p>
                            </div>
                        </div>

                        <div className="history-info-item">
                            <i className="fa-solid fa-clock"></i>
                            <div>
                                <label>Thời Gian Bắt Đầu</label>
                                <p>29/11/2026 - 07:00</p>
                            </div>
                        </div>

                        <div className="history-info-item">
                            <i className="fa-solid fa-clock"></i>
                            <div>
                                <label>Thời Gian Kết Thúc</label>
                                <p>29/11/2026 - 09:00</p>
                            </div>
                        </div>

                        <div className="history-info-item">
                            <i className="fa-solid fa-location-dot"></i>
                            <div>
                                <label>Vị Trí</label>
                                <p>Khu H - Tầng Trệt</p>
                            </div>
                        </div>

                        <div className="history-info-item">
                            <i className="fa-solid fa-clipboard-list"></i>
                            <div>
                                <label>Mục Đích Sử Dụng</label>
                                <p>Thực hành lập trình và làm bài tập nhóm.</p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Đăng ký 2 */}
                <div className="history-card">

                    <div className="history-card-header">
                        <div>
                            <h2>Máy Chiếu Epson</h2>
                            <span>Thiết Bị</span>
                        </div>

                        <span className="history-status using">
                            Đang Sử Dụng
                        </span>
                    </div>

                    <div className="history-card-information">

                        <div className="history-info-item">
                            <i className="fa-solid fa-calendar"></i>
                            <div>
                                <label>Ngày Đăng Ký</label>
                                <p>25/11/2026</p>
                            </div>
                        </div>

                        <div className="history-info-item">
                            <i className="fa-solid fa-clock"></i>
                            <div>
                                <label>Thời Gian Bắt Đầu</label>
                                <p>26/11/2026 - 13:00</p>
                            </div>
                        </div>

                        <div className="history-info-item">
                            <i className="fa-solid fa-clock"></i>
                            <div>
                                <label>Thời Gian Kết Thúc</label>
                                <p>26/11/2026 - 15:00</p>
                            </div>
                        </div>

                        <div className="history-info-item">
                            <i className="fa-solid fa-location-dot"></i>
                            <div>
                                <label>Vị Trí</label>
                                <p>Khu H - Tầng Trệt</p>
                            </div>
                        </div>

                        <div className="history-info-item">
                            <i className="fa-solid fa-clipboard-list"></i>
                            <div>
                                <label>Mục Đích Sử Dụng</label>
                                <p>Trình chiếu nội dung thuyết trình môn học.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default History;
