import { useState } from "react";

function useUpdateIncident(initialStatus) {
    const [status, setStatus] = useState(initialStatus);
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);

    return {
        status,
        setStatus,
        description,
        setDescription,
        image,
        setImage
    };
}

export default useUpdateIncident;
