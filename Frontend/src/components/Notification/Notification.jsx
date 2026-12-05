import "./Notification.css";

function Notification({ message, type }) {

    return (
        <div className={`notification ${type}`}>

            {type === "success" ? (
                <i className="fa-solid fa-circle-check"></i>
            ) : type === "error" ? (
                <i className="fa-solid fa-circle-xmark"></i>
            ) : "" }

            <span>{message}</span>

        </div>
    );
}

export default Notification;