import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import UserForm from "../../../components/UserForm/UserForm.jsx";

function Report() {
    return (
        <div className="report-user">

            <PageTitle
                title="Báo Cáo Sự Cố"
                description="Thông báo thiết bị gặp sự cố để được hỗ trợ."
            />

            <UserForm
                title="Thông Tin Sự Cố"
                icon="fa-solid fa-triangle-exclamation"
                buttonText="Gửi Báo Cáo"
            >

                <div className="user-form-group">
                    <label>Phòng Đặt Thiết Bị</label>
                    <select defaultValue="">
                        <option value="" disabled>-- Chọn phòng --</option>
                        <option>Phòng Máy H003</option>
                        <option>Phòng Máy H005</option>
                        <option>Phòng Thư Viện</option>
                    </select>
                </div>

                <div className="user-form-group">
                    <label>Thiết Bị Gặp Sự Cố</label>
                    <select defaultValue="">
                        <option value="" disabled>-- Chọn thiết bị --</option>
                        <option>Máy Chiếu Epson</option>
                        <option>Laptop Dell</option>
                    </select>
                </div>

                <div className="user-form-group user-form-full">
                    <label>Mô Tả Sự Cố</label>
                    <textarea
                        rows="5"
                        placeholder="Mô tả tình trạng thiết bị đang gặp phải..."
                    ></textarea>
                </div>

                <div className="user-form-group user-form-full">
                    <label>Hình Ảnh Minh Họa</label>
                    <input type="file" accept="image/*" />
                    <p>Tối đa 1 ảnh.</p>
                </div>

            </UserForm>

        </div>
    );
}

export default Report;
