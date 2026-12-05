
import { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext.js";

function useProfile() {
    const { user, editProfiles } = useContext(AuthContext);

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
        const data = {
            user_code: userCode,
            full_name: fullName,
            phone: phone
        };

        const res = await editProfiles(data);

        alert(res.message);
        setIsEditing(false);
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
