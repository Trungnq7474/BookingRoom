import { useContext } from "react";
import { NotificationContext } from "../../../contexts/NotificationContext.js";
import MaintenanceTitle from "./MaintenanceTitle/MaintenanceTitle.jsx";
import MaintenanceTable from "./MaintenanceTable/MaintenanceTable.jsx";
import MaintenanceDetail from "./MaintenanceDetail/MaintenanceDetail.jsx";
import Pagination from "../../../components/Pagination/Pagination.jsx";
import useDetail from "../../../hooks/useDetail.js";
import useMaintenances from "../../../hooks/useMaintenances.js";
import usePagination from "../../../hooks/usePagination.js";
import useSearch from "../../../hooks/useSearch.js";
import useFilter from "../../../hooks/useFilter.js";
import useConfirm from "../../../hooks/useConfirm.js";
import ConfirmModal from "../../../components/ConfirmModal/ConfirmModal.jsx";

function ManagerMaintenance() {
    
    const { showDetail, setShowDetail, selectedDetail, setSelectedDetail } = useDetail();
    const { maintenances, approveMaintenances, rejectMaintenances, deleteMaintenances } = useMaintenances();
    const { search, setSearch, filteredData: searchedData } = useSearch(
        maintenances,
        ["full_name"]
    );
    const { filters, setFilters, filteredData } = useFilter(searchedData);
    const { currentPage, setCurrentPage, pages, pagesNumber } = usePagination(filteredData);
    const { showConfirm, selectedRemove, openConfirm, closeConfirm } = useConfirm();

    const { showNotification } = useContext(NotificationContext);

    return (
        <>
            <MaintenanceTitle
                search={search}
                onSearch={setSearch}
                filters={filters}
                setFilters={setFilters}
            />

            <section className="content">

                <MaintenanceTable 
                    onView={(item) => {
                        setShowDetail(true)
                        setSelectedDetail(item)
                    }}
                    onDelete={(item) => openConfirm(item)}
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
                    message={`Bạn Có Chắc Chắn Muốn Xóa Đề Xuất Bảo Trì Này Không ?`}
                    onClose={closeConfirm}
                    onConfirm={async () => {
                        await deleteMaintenances(selectedRemove.maintenance_id);
                        showNotification("Xóa Đề Xuất Thành Công !", "success");

                        closeConfirm();
                    }}
                />
            ) : ""}

            {showDetail ? 
                <MaintenanceDetail 
                    onClose={() => setShowDetail(false)}
                    maintenance={selectedDetail}
                    onApprove={async (maintenance_id) => {
                        await approveMaintenances(maintenance_id);
                        setSelectedDetail({ ...selectedDetail, status: "Đã Duyệt" });
                    }}
                    onReject={async (maintenance_id) => {
                        await rejectMaintenances(maintenance_id);
                        setSelectedDetail({ ...selectedDetail, status: "Đã Từ Chối" });
                    }}
                /> 
            : ""}
        </>
    )
};

export default ManagerMaintenance;