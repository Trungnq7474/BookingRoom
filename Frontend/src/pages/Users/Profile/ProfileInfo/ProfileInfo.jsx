import "./ProfileInfo.css";
import useProfile from "../../../../hooks/useProfile.js";

function ProfileInfo() {

    const {
        user,
        isEditing,
        userCode,
        setUserCode,
        fullName,
        setFullName,
        phone,
        setPhone,
        handleEdit,
        handleSave

    } = useProfile();
    console.log(user);

    return (
        <>
            <div className="profile-information">

                <div className="profile-information-header">

                    <h2>
                        <i className="fa-solid fa-address-card"></i> Thông Tin Người Dùng
                    </h2>

                    <div className="profile-buttons">

                        <button className="profile-edit-button" onClick={handleEdit}>
                            <i className="fa-solid fa-pen"></i>
                            Chỉnh Sửa
                        </button>

                        <button className="profile-save-button" onClick={handleSave} disabled={!isEditing}>
                            <i className="fa-solid fa-floppy-disk"></i>
                            Lưu Thay Đổi
                        </button>

                    </div>

                </div>

                <div className="profile-information-list">

                    <div className="profile-item">
                        <label>Mã Số</label>
                        <input
                            value={userCode}
                            onChange={(e) => setUserCode(e.target.value)}
                            readOnly={!isEditing}
                        />
                    </div>

                    <div className="profile-item">
                        <label>Họ Và Tên</label>
                        <input
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            readOnly={!isEditing}
                        />
                    </div>

                    <div className="profile-item">
                        <label>Email</label>
                        <input value={user?.email || ""} readOnly />
                    </div>

                    <div className="profile-item">
                        <label>Số Điện Thoại</label>
                        <input
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            readOnly={!isEditing}
                        />
                    </div>

                </div>

            </div>
        </>
    );
}

export default ProfileInfo;
