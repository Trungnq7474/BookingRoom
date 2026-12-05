import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../../contexts/AuthContext.js"
import { NotificationContext } from "../../../../contexts/NotificationContext.js";
import "./ProfileAvatar.css";

function ProfileAvatar() {

    const { user, logout } = useContext(AuthContext);

    const { showNotification } = useContext(NotificationContext);

    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();

        showNotification("Đăng Xuất Thành Công !", "success");

        navigate("/");
    };

    return (
        <>
            <div className="profile-avatar">

                <div className="profile-avatar-icon">
                    <i className="fa-solid fa-user"></i>
                </div>

                <h2>{user?.full_name}</h2>
                <p className={`profile-role ${
                    user?.role === "Sinh Viên" ? "student" :
                    user?.role === "Giảng Viên" ? "teacher" :
                    user?.role === "Nhân Viên Kỹ Thuật" ? "technician" : ""
                }`}>
                    {user?.role}
                </p>

                <button
                    className="profile-logout-button"
                    onClick={handleLogout}
                >
                    <i className="fa-solid fa-right-from-bracket"></i>
                    Đăng Xuất
                </button>

            </div>
        </>
    )
}

export default ProfileAvatar;