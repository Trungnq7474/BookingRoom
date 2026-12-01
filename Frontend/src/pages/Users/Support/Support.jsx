import "./Support.css";
import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import SupportQues from "./SupportQues/SupportQues.jsx";
import SupportContact from "./SupportContact/SupportContact.jsx";

function Support() {
    return (
        <div className="support-user">

            <PageTitle
                title="Trợ Giúp"
                description="Giải đáp thắc mắc và hỗ trợ khi sử dụng hệ thống."
            />

            <SupportQues />

            <SupportContact />

        </div>
    )
}

export default Support;
