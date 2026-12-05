import { useState, useContext } from "react";
import { addIncident } from "../services/incidentsService.js";
import { NotificationContext } from "../contexts/NotificationContext.js";

function useReport() {
    const [type, setType] = useState("");
    const [selectedRoom, setSelectedRoom] = useState("");
    const [selectedTool, setSelectedTool] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);

    const { showNotification } = useContext(NotificationContext);

    const addReports = async (data) => {
        try {
            await addIncident(data);

            showNotification("Gửi Sự Cố Thành Công!", "success");

            setType("");
            setSelectedRoom("");
            setSelectedTool("");
            setDescription("");
            setImage(null);

        } catch (err) {
            console.log(err);
        }
    };
    return {
        type,
        setType,
        selectedRoom,
        setSelectedRoom,
        selectedTool,
        setSelectedTool,
        description,
        setDescription,
        image,
        setImage,
        addReports
    };
}

export default useReport;