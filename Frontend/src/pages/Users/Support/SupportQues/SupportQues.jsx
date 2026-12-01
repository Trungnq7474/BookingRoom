import "./SupportQues.css";

function SupportQues() {
    return (
        <>
            <div className="support-section">

                <div className="support-section-title">
                    <i className="fa-solid fa-circle-question"></i>
                    <h2>Câu Hỏi Thường Gặp</h2>
                </div>

                <div className="support-question">
                    <h3>Làm thế nào để đăng ký thiết bị ?</h3>
                    <p>Truy cập mục Đăng Ký Phòng Và Thiết Bị, chọn thiết bị cần đăng ký, điền thông tin và gửi đăng ký.</p>
                </div>

                <div className="support-question">
                    <h3>Làm thế nào để xem lịch sử đăng ký ?</h3>
                    <p>Truy cập mục Lịch Sử Đăng Ký để xem các danh sách đã đăng ký</p>
                </div>

                <div className="support-question">
                    <h3>Làm thế nào khi đăng ký bị từ chối ?</h3>
                    <p>Bạn có thể xem trạng thái đăng ký và kiểm tra thông tin xử lý trong mục Lịch Sử Đăng Ký.</p>
                </div>

                <div className="support-question">
                    <h3>Làm thế nào để báo cáo sự cố ?</h3>
                    <p>Truy cập mục Báo Cáo Sự Cố, nhập nội dung sự cố và gửi báo cáo để được tiếp nhận.</p>
                </div>

            </div>
        </>
    )
}

export default SupportQues;
