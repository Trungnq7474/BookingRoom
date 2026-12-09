import { useState, useEffect, useContext } from "react";
import {
    getMaintenance,
    addMaintenance,
    approveMaintenance,
    deleteMaintenance,
    rejectMaintenance,
    updateMaintenance
} from "../services/maintenancesService.js";

import { NotificationContext } from "../contexts/NotificationContext.js";

function useMaintenances(maintenanceData) {

    const [maintenances, setMaintenances] = useState([]);

    const [type, setType] = useState(maintenanceData?.type || "");
    const [selectedRoom, setSelectedRoom] = useState(maintenanceData?.selectedRoom || "");
    const [selectedTool, setSelectedTool] = useState(maintenanceData?.selectedTool || "");

    const [maintenanceType, setMaintenanceType] = useState("");
    const [reason, setReason] = useState("");
    const [image, setImage] = useState(null);

    const { showNotification } = useContext(NotificationContext);

    useEffect(() => {
        const getMaintenances = async () => {
            try {
                const res = await getMaintenance();
                setMaintenances(res.data);
            }
            catch (err) {
                console.log(err);
            }
        };

        getMaintenances();
    }, []);

    const addMaintenances = async (data) => {
        try {
            await addMaintenance(data);

            showNotification("Gửi Đề Xuất Bảo Trì Thành Công !", "success");

            setType("");
            setSelectedRoom("");
            setSelectedTool("");
            setMaintenanceType("");
            setReason("");
            setImage(null);
        }
        catch (err) {
            console.log(err);
        }
    };

    const approveMaintenances = async (maintenance_id) => {
        try {
            await approveMaintenance(maintenance_id);

            const res = await getMaintenance();
            setMaintenances(res.data);
        }
        catch (err) {
            console.log(err);
        }
    };

    const deleteMaintenances = async (maintenance_id) => {
        try {
            await deleteMaintenance(maintenance_id);

            const res = await getMaintenance();
            setMaintenances(res.data);
        }
        catch (err) {
            console.log(err);
        }
    };

    const rejectMaintenances = async (maintenance_id) => {
        try {
            await rejectMaintenance(maintenance_id);

            const res = await getMaintenance();
            setMaintenances(res.data);
        }
        catch (err) {
            console.log(err);
        }
    };

    const updateMaintenances = async (maintenance_id, data) => {
        try {
            await updateMaintenance(maintenance_id, data);

            const res = await getMaintenance();
            setMaintenances(res.data)
        }

        catch (err) {
            console.log(err);
        }
    };

    return {
        maintenances,

        type, setType,
        selectedRoom, setSelectedRoom,
        selectedTool, setSelectedTool,
        maintenanceType, setMaintenanceType,
        reason, setReason,
        image, setImage,

        addMaintenances,
        approveMaintenances,
        deleteMaintenances,
        rejectMaintenances,
        updateMaintenances
    };
}

export default useMaintenances;
