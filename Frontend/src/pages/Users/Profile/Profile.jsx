import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import ProfileAvatar from "./ProfileAvatar/ProfileAvatar.jsx";
import ProfileInfo from "./ProfileInfo/ProfileInfo.jsx";
import "./Profile.css";

function Profile() {
    return (
        <div className="profile-user">

            <PageTitle
                title="Thông Tin Cá Nhân"
                description="Xem và quản lý thông tin tài khoản của bạn."
            />

            <div className="profile-container">

                <ProfileAvatar />

                <ProfileInfo />

            </div>

        </div>
    );
}

export default Profile;
