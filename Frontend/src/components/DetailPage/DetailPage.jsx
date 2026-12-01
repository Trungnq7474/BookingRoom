import "./DetailPage.css";

function DetailPage({ image, name, status, statusIcon, statusClass, children, onClose }) {
    return (
        <div className="detail-page-overlay">

            <div className="detail-page-container">

                <div className="detail-page-image">
                    <img src={image} alt="Ảnh" />
                </div>

                <div className="detail-page-content">

                    <div className="detail-page-title">
                        <h2>{name}</h2>

                        <span className={`detail-page-status ${statusClass}`}>
                            <i className={statusIcon}></i>
                            {status}
                        </span>
                    </div>

                    <div className="detail-page-information">
                        {children}
                    </div>

                    <div className="detail-page-actions">
                        <button className="detail-page-button-close" onClick={onClose}>
                            <i className="fa-solid fa-xmark"></i>
                            Đóng
                        </button>

                        <button className="detail-page-button-booking">
                            <i className="fa-solid fa-calendar-check"></i>
                            Đặt Lịch
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default DetailPage;
