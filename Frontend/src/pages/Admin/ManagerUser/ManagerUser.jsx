import { useContext } from "react";
import { NotificationContext } from "../../../contexts/NotificationContext.js";
import UserTitle from "./UserTitle/UserTitle.jsx";
import UserTable from "./UserTable/UserTable.jsx";
import Pagination from "../../../components/Pagination/Pagination.jsx";
import UserForm from "./UserForm/UserForm.jsx";
import useAdd from "../../../hooks/useAdd.js";
import useEdit from "../../../hooks/useEdit.js";
import useUsers from "../../../hooks/useUsers.js";
import usePagination from "../../../hooks/usePagination.js";
import useSearch from "../../../hooks/useSearch.js";
import useFilter from "../../../hooks/useFilter.js";
import useConfirm from "../../../hooks/useConfirm.js";
import ConfirmModal from "../../../components/ConfirmModal/ConfirmModal.jsx";

function ManagerUser() {

    const { show, setShow } = useAdd();
    const { showEdit, setShowEdit, selectedItem, setSelectedItem } = useEdit();
    const { users, addUsers, editUsers, deleteUsers } = useUsers();
    const { search, setSearch, filteredData: searchedData } = useSearch(
        users,
        ["full_name", "user_code"]
    );
    const { filters, setFilters, filteredData } = useFilter(searchedData);
    const { currentPage, setCurrentPage, pages, pagesNumber } = usePagination(filteredData);
    const { showConfirm, selectedRemove, openConfirm, closeConfirm } = useConfirm();

    const { showNotification } = useContext(NotificationContext);

    return (
        <>
            <UserTitle 
                onAdd={() => setShow(true)}
                search={search}
                onSearch={setSearch}
                filters={filters}
                setFilters={setFilters} 
            />

            <section className="content">

                <UserTable 
                    onEdit={(item) => {
                        setSelectedItem(item);
                        setShowEdit(true);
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
                    message={`Bạn Có Chắc Chắn Muốn Xóa Người Dùng Này Không ?`}
                    onClose={closeConfirm}
                    onConfirm={async () => {
                        await deleteUsers(selectedRemove.user_id);

                        showNotification("Xóa Người Dùng Thành Công !", "success");
                        closeConfirm();
                    }}
                />
            ) : ""}

            {show ? 
                <UserForm 
                    onClose={() => setShow(false)}
                    onAdd={addUsers}
                    isEdit={false} 
                /> 
            : ""}

            {showEdit ? 
                <UserForm 
                    onClose={() => setShowEdit(false)} 
                    onEdit={editUsers}
                    user={selectedItem}
                    isEdit={true}
                /> 
            : ""} 

        </>
    )
}

export default ManagerUser;