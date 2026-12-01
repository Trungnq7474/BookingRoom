import "./UserForm.css";

function UserForm({ title, icon, children, buttonText, onSubmit }) {
    return (
        <div className="user-form-container">

            <div className="user-form-header">
                <i className={icon}></i>
                <h2>{title}</h2>
            </div>

            <form onSubmit={onSubmit}>
                <div className="user-form">
                    {children}
                </div>

                <div className="user-form-actions">
                    <button className="user-form-reset" type="reset">
                        <i className="fa-solid fa-rotate-left"></i>
                        Làm Mới
                    </button>

                    <button className="user-form-submit" type="submit">
                        <i className="fa-solid fa-paper-plane"></i>
                        {buttonText}
                    </button>
                </div>
            </form>

        </div>
    );
}

export default UserForm;