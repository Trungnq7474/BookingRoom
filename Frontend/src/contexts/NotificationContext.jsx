import { useState } from "react";
import { NotificationContext } from "./NotificationContext.js";
import Notification from "../components/Notification/Notification.jsx";

function NotificationProvider({ children }) {

    const [notification, setNotification] = useState("");

    const showNotification = (message, type = "success") => {

        setNotification({
            message: message,
            type: type
        });

        setTimeout(() => {
            setNotification(null);
        }, 2000);
    };

    return (
        <NotificationContext.Provider value={{ showNotification }}>

            {children}

            {notification ? (
                <Notification
                    message={notification.message}
                    type={notification.type}
                />
            ) : ""}

        </NotificationContext.Provider>
    );
}

export default NotificationProvider;