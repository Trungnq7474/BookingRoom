import { useContext } from "react";
import { AuthContext } from "../../../../contexts/AuthContext.js";
import "./SupportQues.css";

function SupportQues() {
    const { user } = useContext(AuthContext);

    return (
        <div className="support-section">

            <div className="support-section-title">
                <i className="fa-solid fa-circle-question"></i>
                <h2>Câu Hỏi Thường Gặp</h2>
            </div>

            {user?.role === "Nhân Viên Kỹ Thuật" ? (
                <>
                    <div className="support-question">
                        <h3>Làm thế nào để xem công việc được phân công ?</h3>
                        <p>Truy cập mục Công Việc Sự Cố Kỹ Thuật để xem danh sách sự cố được phân công và chọn sự cố để xem chi tiết.</p>
                    </div>

                    <div className="support-question">
                        <h3>Làm thế nào để tiếp nhận sự cố ?</h3>
                        <p>Chọn sự cố được phân công và thực hiện thao tác tiếp nhận để bắt đầu xử lý.</p>
                    </div>

                    <div className="support-question">
                        <h3>Làm thế nào để cập nhật tiến độ sự cố ?</h3>
                        <p>Truy cập mục Cập Nhật Tiến Độ Sự Cố và cập nhật trạng thái theo tiến độ thực tế.</p>
                    </div>

                    <div className="support-question">
                        <h3>Làm thế nào để hoàn thành công việc ?</h3>
                        <p>Sau khi khắc phục xong sự cố, cập nhật trạng thái thành Đã Hoàn Thành.</p>
                    </div>

                </>
            ) : (
                <>

                    <div className="support-question">
                        <h3>Làm thế nào để đăng ký thiết bị ?</h3>
                        <p>Truy cập mục Đăng Ký Phòng Và Thiết Bị, chọn thiết bị cần đăng ký, điền thông tin và gửi đăng ký.</p>
                    </div>

                    <div className="support-question">
                        <h3>Làm thế nào để xem lịch sử đăng ký ?</h3>
                        <p>Truy cập mục Lịch Sử Đăng Ký để xem danh sách các phòng và thiết bị đã đăng ký.</p>
                    </div>

                    <div className="support-question">
                        <h3>Làm thế nào khi đăng ký bị từ chối ?</h3>
                        <p>Bạn có thể xem trạng thái đăng ký và kiểm tra thông tin xử lý trong mục Lịch Sử Đăng Ký.</p>
                    </div>

                    <div className="support-question">
                        <h3>Làm thế nào để báo cáo sự cố ?</h3>
                        <p>Truy cập mục Báo Cáo Sự Cố, nhập nội dung sự cố và gửi báo cáo để được tiếp nhận.</p>
                    </div>

                </>
            )}

        </div>
    );
}

export default SupportQues;
