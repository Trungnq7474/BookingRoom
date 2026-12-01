import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext.js";
import { loginUser, getProfile, logoutUser } from "../services/authsService.js";

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const checkLogin = async () => {
            try {
                const res = await getProfile();
                setUser(res.data);
            }

            catch {
                setUser(null);
            }
        };

        checkLogin();
    }, []);

    const login = async (email, password) => {
        try {
            const res = await loginUser({ email, password });

            if (res.data.user) {
                setUser(res.data.user);
            }

            return res.data;
        }
        catch (err) {
            return err.response?.data;
        }
    };

    const logout = async () => {
        try {
            await logoutUser();
            setUser(null);
        }
        catch (err) {
            console.log(err);
        }
    };

    return (
        <>
            <AuthContext.Provider value={{ user, login, logout }}>
                {children}
            </AuthContext.Provider>
        </>
    );
}

export default AuthProvider;
