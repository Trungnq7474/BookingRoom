import { useState, useEffect } from "react";
import { getIncident, deleteIncident, assignIncident, receiveIncident, updateIncident } from "../services/incidentsService.js";

function useIncidents() {
    const [incidents, setIncidents] = useState([]);

    useEffect(() => {
        const getIncidents = async () => {
            try {
                const res = await getIncident();
                setIncidents(res.data);
            } 
            
            catch (err) {
                console.log(err);
            }
        };

        const interval = setInterval(() => {
            getIncidents();  
        }, 100);

        return () => clearInterval(interval);

    }, []);

    const deleteIncidents = async (incident_id) => {
            try {
                await deleteIncident(incident_id)
                
                const res = await getIncident();
                setIncidents(res.data);
            }
            
            catch (err) {
                console.log(err);
            }  
        };
    
    const assignIncidents = async (incident_id, employment) => {
        try {
            await assignIncident(incident_id, employment);

            const res = await getIncident();
            setIncidents(res.data);

        } 
        
        catch (err) {
            console.log(err);
        }
    };

    const receiveIncidents = async (incident_id) => {
        try {
            await receiveIncident(incident_id);

            const res = await getIncident();
            setIncidents(res.data);
        }

        catch (err) {
            console.log(err);
        }
    };

    const updateIncidents = async (incident_id, data) => {
        try {
            await updateIncident(incident_id, data);

            const res = await getIncident();
            setIncidents(res.data);
        }

        catch (err) {
            console.log(err);
        }
        
    };

    return { incidents, deleteIncidents, assignIncidents, receiveIncidents, updateIncidents };
}

export default useIncidents;