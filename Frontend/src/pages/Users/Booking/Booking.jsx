import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import UserForm from "../../../components/UserForm/UserForm.jsx";

function Booking() {
    return (
        <div className="booking-user">

            <PageTitle
                title="Đăng Ký Phòng Và Thiết Bị"
                description="Điền thông tin để đăng ký sử dụng phòng hoặc thiết bị."
            />

            <UserForm
                title="Thông Tin Đăng Ký"
                icon="fa-solid fa-clipboard-list"
                buttonText="Gửi Đăng Ký"
            >

                <div className="user-form-group">
                    <label>Loại Đăng Ký</label>
                    <select defaultValue="">
                        <option value="" disabled>-- Chọn loại đăng ký --</option>
                        <option value="Phòng Máy">Phòng Máy</option>
                        <option value="Phòng Thư Viện">Phòng Thư Viện</option>
                        <option value="Thiết Bị">Thiết Bị</option>
                    </select>
                </div>

                <div className="user-form-group">
                    <label>Phòng</label>
                    <select defaultValue="">
                        <option value="" disabled>-- Chọn phòng --</option>
                        <option>Phòng Máy H003</option>
                        <option>Phòng Máy H005</option>
                        <option>Phòng Thư Viện</option>
                    </select>
                </div>

                <div className="user-form-group">
                    <label>Thiết Bị</label>
                    <select defaultValue="">
                        <option value="" disabled>-- Chọn thiết bị --</option>
                        <option>Máy Chiếu Epson</option>
                        <option>Laptop Dell</option>
                    </select>
                </div>

                <div className="user-form-group">
                    <label>Thời Gian Bắt Đầu</label>
                    <input type="datetime-local" />
                </div>

                <div className="user-form-group">
                    <label>Thời Gian Kết Thúc</label>
                    <input type="datetime-local" />
                </div>

                <div className="user-form-group user-form-full">
                    <label>Mục Đích Sử Dụng</label>
                    <textarea
                        placeholder="Nhập mục đích sử dụng..."
                        rows="4"
                    ></textarea>
                </div>

            </UserForm>

        </div>
    );
}

export default Booking;
