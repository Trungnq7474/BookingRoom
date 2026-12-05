import { useState, useContext } from "react";
import Login from "../../components/Login/Login.jsx";
import { AuthContext } from "../../contexts/AuthContext.js";
import { useNavigate } from "react-router-dom";
import { NotificationContext } from "../../contexts/NotificationContext.js";

function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { login } = useContext(AuthContext);

    const { showNotification } = useContext(NotificationContext);

    const navigate = useNavigate();

    const handleLogin = async () => {
        const res = await login(email, password);
        
        if (res?.user) {

            showNotification("Đăng Nhập Thành Công !", "success");

            if (res.user.role === "Admin") {
                navigate("/admin");
            }
            
            else if (res.user.role === "Sinh Viên" || res.user.role === "Giảng Viên") {
                navigate("/user");
            }
    
            else if (res.user.role === "Nhân Viên Kỹ Thuật") {
                navigate("/technician");
            }
        }
        else {
            showNotification("Email Hoặc Mật Khẩu Không Đúng !", "error");
        }
    };

    return (
        <Login
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            login={handleLogin}
        />
    );
}

export default LoginPage;
