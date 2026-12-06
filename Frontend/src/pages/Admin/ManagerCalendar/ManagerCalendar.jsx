import { useContext } from "react";
import { NotificationContext } from "../../../contexts/NotificationContext.js";
import CalendarTitle from "./CalendarTitle/CalendarTitle.jsx";
import CalendarTable from "./CalendarTable/CalendarTable.jsx";
import Pagination from "../../../components/Pagination/Pagination.jsx";
import CalendarDetail from "./CalendarDetail/CalendarDetail.jsx";
import useDetail from "../../../hooks/useDetail.js";
import useBookings from "../../../hooks/useBookings.js";
import usePagination from "../../../hooks/usePagination.js";
import useSearch from "../../../hooks/useSearch.js";
import useFilter from "../../../hooks/useFilter.js";
import useConfirm from "../../../hooks/useConfirm.js";
import ConfirmModal from "../../../components/ConfirmModal/ConfirmModal.jsx";

function ManagerCalendar() {

    const { showDetail, setShowDetail, selectedDetail, setSelectedDetail } = useDetail();
    const { bookings, deleteBookings, approveBookings, rejectBookings } = useBookings();
    const { search, setSearch, filteredData: searchedData } = useSearch(
        bookings,
        ["full_name", "role"]
    );
    const { filters, setFilters, filteredData } = useFilter(searchedData);
    const { currentPage, setCurrentPage, pages, pagesNumber } = usePagination(filteredData);
    const { showConfirm, selectedRemove, openConfirm, closeConfirm } = useConfirm();

    const { showNotification } = useContext(NotificationContext);

    return (
        <>
            <CalendarTitle
                search={search}
                onSearch={setSearch}
                filters={filters}
                setFilters={setFilters}
            />

            <section className="content">

                <CalendarTable 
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
                    message={`Bạn Có Chắc Chắn Muốn Xóa Đăng Ký Này Không ?`}
                    onClose={closeConfirm}
                    onConfirm={async () => {
                        await deleteBookings(selectedRemove.booking_id);
                        showNotification("Xóa Đăng Ký Thành Công !", "success");

                        closeConfirm();
                    }}
                />
            ) : ""}

            {showDetail ? 
                <CalendarDetail 
                    onClose={() => setShowDetail(false)}
                    booking={selectedDetail} 
                    onApprove={async (booking_id) => {
                        await approveBookings(booking_id);
                        setSelectedDetail({ ...selectedDetail, status: "Đã Duyệt" });
                    }}
                    onReject={async (booking_id) => {
                        await rejectBookings(booking_id);
                        setSelectedDetail({ ...selectedDetail, status: "Đã Từ Chối" });
                    }}
                /> 
            : ""}
        </>
    )
}

export default ManagerCalendar;