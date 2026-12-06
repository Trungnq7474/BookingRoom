import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import ProfileAvatar from "./ProfileAvatar/ProfileAvatar.jsx";
import ProfileInfo from "./ProfileInfo/ProfileInfo.jsx";
import "./Profile.css";

function Profile() {
    return (
        <div className="profile-user">

            <PageTitle
                title="Thông Tin Cá Nhân"
                description="Xem Và Quản Lý Thông Tin Tài Khoản Cá Nhân."
            />

            <div className="profile-container">

                <ProfileAvatar />

                <ProfileInfo />

            </div>

        </div>
    );
}

export default Profile;
