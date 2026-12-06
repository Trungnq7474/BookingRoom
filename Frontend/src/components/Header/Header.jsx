import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext.js";
import "./Header.css";
import Logo from "../../assets/Logo.png";

function Header() {

    const { user } = useContext(AuthContext);

    return (
        <header className="header-user">

            <div className="header-logo">
                <NavLink to="/user">
                    <img src={Logo} alt="Logo" />
                </NavLink> 
            </div>

            <nav className="header-user-menu">

                <NavLink to="/user" end>
                    <i className="fa-solid fa-house"></i>
                    Trang Chủ
                </NavLink>

                <NavLink to="/user/calendar">
                    <i className="fa-solid fa-calendar-days"></i>
                    Lịch
                </NavLink>

                <NavLink to="/user/support">
                    <i className="fa-solid fa-circle-question"></i>
                    Trợ Giúp
                </NavLink>

                <NavLink to="/user/profile">
                    <i className="fa-solid fa-address-card"></i>
                    Cá Nhân
                </NavLink>

            </nav>
            
            <div className="header-user-right">

                <div className="header-user-notification">
                    <i className="fa-solid fa-bell"></i>
                </div>

                <div className="header-user-icon">

                    <div className="header-user-avatar">
                        <i className="fa-solid fa-user"></i>
                    </div>

                    <div className="header-user-information">

                        {user?.user_code ? (
                            <span className="header-user-code">
                                {
                                    user?.role === "Sinh Viên" ? "MSSV" 
                                    : user?.role ==="Giảng Viên" ? "MSGV"
                                    : user?.role === "Nhân Viên Kỹ Thuật" ? "MSNVKT"
                                    : ""
                                }
                                : {user?.user_code}
                            </span>
                        ) : ""}

                        <span className="header-user-name">
                            {user?.full_name || ""}
                        </span>

                    </div>

                </div>

            </div>

        </header>
    );
}

export default Header;
