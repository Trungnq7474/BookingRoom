import { useState } from "react";

function useConfirm() {
    const [showConfirm, setShowConfirm] = useState(false);
    const [selectedRemove, setSelectedRemove] = useState(null);

    const openConfirm = (item) => {
        setSelectedRemove(item);
        setShowConfirm(true);
    };

    const closeConfirm = () => {
        setShowConfirm(false);
        setSelectedRemove(null);
    };

    return {
        showConfirm,
        selectedRemove,
        openConfirm,
        closeConfirm
    };
}

export default useConfirm;