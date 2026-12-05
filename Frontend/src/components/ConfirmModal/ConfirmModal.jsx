import "./ConfirmModal.css";

function ConfirmModal({ title, message, onClose, onConfirm }) {
    return (
        <div className="confirm-overlay">
            <div className="confirm-modal">

                <div className="confirm-icon">
                    <i className="fa-solid fa-circle-exclamation"></i>
                </div>

                <h2>{title}</h2>

                <p>{message}</p>

                <div className="confirm-buttons">
                    <button
                        className="confirm-cancel"
                        onClick={onClose}
                    >
                        <i class="fa-solid fa-x"></i> Hủy
                    </button>

                    <button
                        className="confirm-delete"
                        onClick={onConfirm}
                    >
                        <i className="fa-solid fa-trash"></i> Xóa
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ConfirmModal;
