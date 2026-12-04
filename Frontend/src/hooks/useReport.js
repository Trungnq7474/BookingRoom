import { useState } from "react";
import { addIncident } from "../services/incidentsService.js";

function useReport() {
    const [type, setType] = useState("");
    const [selectedRoom, setSelectedRoom] = useState("");
    const [selectedTool, setSelectedTool] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);

    const addReports = async (data) => {
        try {
            await addIncident(data);

            alert("Gửi Báo Cáo Thành Công !");

            setType("");
            setSelectedRoom("");
            setSelectedTool("");
            setDescription("");
            setImage(null);

        } catch (err) {
            alert("Gửi Báo Cáo Thất Bại !");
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