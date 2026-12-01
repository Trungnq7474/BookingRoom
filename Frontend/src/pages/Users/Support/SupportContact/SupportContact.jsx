import "./SupportContact.css";

function SupportContact() {
    return (
        <>
            <div className="support-section">

                <div className="support-section-title">
                    <i className="fa-solid fa-headset"></i>
                    <h2>Liên Hệ Hỗ Trợ</h2>
                </div>

                <div className="support-contact">
                    <i className="fa-solid fa-envelope"></i>
                    <div>
                        <h3>Email Hỗ Trợ</h3>
                        <p>LIC@UT.EDU.VN</p>
                    </div>
                </div>

                <div className="support-contact">
                    <i className="fa-solid fa-phone"></i>
                    <div>
                        <h3>Số Điện Thoại</h3>
                        <p>(028) 35 126 169</p>
                    </div>
                </div>

                <div className="support-contact">
                    <i className="fa-solid fa-location-dot"></i>
                    <div>
                        <h3>Địa Chỉ</h3>
                        <p>Cơ sở 3: Số 70 đường Tô Ký, P. Trung Mỹ Tây, TP. HCM</p>
                    </div>
                </div>

            </div>
        </>
    )
}

export default SupportContact;
