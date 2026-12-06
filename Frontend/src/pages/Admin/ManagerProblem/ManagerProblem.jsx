import { useContext } from "react";
import { NotificationContext } from "../../../contexts/NotificationContext.js";
import ProblemTitle from "./ProblemTitle/ProblemTitle.jsx";
import ProblemTable from "./ProblemTable/ProblemTable.jsx";
import ProblemDetail from "./ProblemDetail/ProblemDetail.jsx";
import Pagination from "../../../components/Pagination/Pagination.jsx";
import useDetail from "../../../hooks/useDetail.js";
import useIncidents from "../../../hooks/useIncidents.js";
import usePagination from "../../../hooks/usePagination.js";
import useSearch from "../../../hooks/useSearch.js";
import useFilter from "../../../hooks/useFilter.js";
import useConfirm from "../../../hooks/useConfirm.js";
import ConfirmModal from "../../../components/ConfirmModal/ConfirmModal.jsx";

function ManagerProblem() {

    const { showDetail, setShowDetail, selectedDetail, setSelectedDetail } = useDetail();
    const { incidents, deleteIncidents, assignIncidents } = useIncidents();
    const { search, setSearch, filteredData: searchedData } = useSearch(
        incidents,
        ["full_name", "tooltype"]
    ); 
    const { filters, setFilters, filteredData } = useFilter(searchedData);
    const { currentPage, setCurrentPage, pages, pagesNumber } = usePagination(filteredData);
    const { showConfirm, selectedRemove, openConfirm, closeConfirm } = useConfirm();

    const { showNotification } = useContext(NotificationContext);

    
    return (
        <>
            <ProblemTitle 
                search={search}
                onSearch={setSearch}
                filters={filters}
                setFilters={setFilters}
            />

            <section className="content">

                <ProblemTable 
                    onView={(item) => {
                        setShowDetail(true);
                        setSelectedDetail(item);
                    }}
                    onDelete={(item) => openConfirm(item)}
                    onAssign={(incident_id, employment) => {
                        assignIncidents(incident_id, employment);
                    }}

                    data={pages}
                />

                <Pagination 
                    pages={pagesNumber}
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}
                />

            </section>

            {showConfirm ? (
                <ConfirmModal
                    title="XÁC NHẬN XÓA"
                    message={`Bạn Có Chắc Chắn Muốn Xóa Sự Cố Này Không ?`}
                    onClose={closeConfirm}
                    onConfirm={async () => {
                        await deleteIncidents(selectedRemove.incident_id);
                        showNotification("Xóa Sự Cố Thành Công !", "success");

                        closeConfirm();
                    }}
                />
            ) : ""}
            
            {showDetail ? 
                <ProblemDetail 
                    onClose={() => setShowDetail(false)}
                    incident={selectedDetail} 
                /> 
            : "" }

        </>
    )
}

export default ManagerProblem;