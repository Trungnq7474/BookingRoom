import { useContext } from "react";
import { AuthContext } from "../../../../contexts/AuthContext.js";
import "./ProfileInfo.css";

function ProfileInfo() {

    const { user } = useContext(AuthContext);

    return (
        <>
            <div className="profile-information">

                <div className="profile-information-header">

                    <h2>
                        <i className="fa-solid fa-address-card"></i> Thông Tin Người Dùng
                    </h2>

                    <div className="profile-buttons">

                        <button className="profile-edit-button">
                            <i className="fa-solid fa-pen"></i>
                            Chỉnh Sửa
                        </button>

                        <button className="profile-save-button">
                            <i className="fa-solid fa-floppy-disk"></i>
                            Lưu Thay Đổi
                        </button>

                    </div>

                </div>

                <div className="profile-information-list">

                    <div className="profile-item">
                        <label>Mã Số</label>
                        <input value={user?.user_code || ""} readOnly />
                    </div>

                    <div className="profile-item">
                        <label>Họ Và Tên</label>
                        <input value={user?.full_name || ""} readOnly />
                    </div>

                    <div className="profile-item">
                        <label>Email</label>
                        <input value={user?.email || ""} readOnly />
                    </div>

                    <div className="profile-item">
                        <label>Số Điện Thoại</label>
                        <input value={user?.phone || ""} readOnly />
                    </div>

                </div>

            </div>
        </>
    );
}

export default ProfileInfo;
