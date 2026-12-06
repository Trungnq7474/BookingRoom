import "./Support.css";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import SupportQues from "./SupportQues/SupportQues.jsx";
import SupportContact from "./SupportContact/SupportContact.jsx";

function Support() {
    return (
        <div className="support-user">

            <PageTitle
                title="Trợ Giúp"
                description="Giải Đáp Thắc Mắc Và Hỗ Trợ Khi Sử Dụng Hệ Thống."
            />

            <SupportQues />

            <SupportContact />

        </div>
    )
}

export default Support;
