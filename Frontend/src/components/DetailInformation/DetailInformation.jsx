import "./DetailInformation.css";

function DetailInformation({
    onClose,
    image,
    status,
    name,
    title,
    statusIcon,
    statusClass,
    information,
    registration,
    extraContent
}) {
    return (
        <div className="detail-information-overlay">

                <div className="detail-information-content">

                    <div className="detail-information-product">

                        <div className="detail-information-image">
                            <img src={image} alt="Ảnh chi tiết" />
                        </div>

                        <div className="detail-information-info">

                            <span className={`detail-information-status ${statusClass}`}>
                                <i className={statusIcon}></i>
                                {status}
                            </span>

                            <h2>{name}</h2>

                            {information}

                        </div>

                    </div>

                    <div className="detail-information-registration">

                        <div className="detail-information-registration-inner">

                            <h3>{title}</h3>

                            {registration}

                        </div>

                    </div>

                    {extraContent}

                    <div className="detail-information-buttons">
                        <button
                            className="detail-information-button-close"
                            onClick={onClose}
                        >
                            <i className="fa-solid fa-xmark"></i>
                            Đóng
                        </button>
                    </div>

                </div>
        </div>
    );
}

export default DetailInformation;
