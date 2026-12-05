import { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext.js";
import { NotificationContext } from "../contexts/NotificationContext.js";

function useProfile() {
    const { user, editProfiles } = useContext(AuthContext);

    const { showNotification } = useContext(NotificationContext);

    const [isEditing, setIsEditing] = useState(false);
    const [userCode, setUserCode] = useState("");
    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");

    const handleEdit = () => {
        setUserCode(user.user_code);
        setFullName(user.full_name);
        setPhone(user.phone);

        setIsEditing(true);
    };

    const handleSave = async () => {

        if (!userCode.trim() || !fullName.trim() || !phone.trim()) {
            showNotification("Vui Lòng Nhập Đầy Đủ Thông Tin !", "error");
            return;
        }

        const data = {
            user_code: userCode,
            full_name: fullName,
            phone: phone
        };

        try {
            const res = await editProfiles(data);

            if (res) {
                showNotification("Cập Nhật Thông Tin Thành Công!", "success");
                setIsEditing(false);
            }
        }
        catch (err) {
            console.log(err);
        }
    };

    return {
        user,
        isEditing,
        userCode: isEditing ? userCode : user?.user_code || "",
        setUserCode,
        fullName: isEditing ? fullName : user?.full_name || "",
        setFullName,
        phone: isEditing ? phone : user?.phone || "",
        setPhone,
        handleEdit,
        handleSave
    };
}

export default useProfile;
