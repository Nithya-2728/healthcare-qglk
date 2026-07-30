import { useState } from "react";
import api from "../services/api";

function AddPatient() {

    const [patient, setPatient] = useState({
        Name: "",
        Email: "",
        Age: "",
        gender: "",
        bloodgroup: "",
        height: "",
        weight: "",
        heartrate: "",
        bloodpressure: "",
        OxygenLevel: "",
        HealthScore: ""
    });

    const handleChange = (e) => {
        setPatient({
            ...patient,
            [e.target.name]: e.target.value
        });
    };

    const savePatient = async () => {
        try {
            await api.post("/patients", patient);
            alert("Patient Added Successfully!");
        } catch (err) {
            console.error(err);
            alert("Error adding patient");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>HealthTwin AI</h1>

            <input name="Name" placeholder="Name" onChange={handleChange} /><br /><br />
            <input name="Email" placeholder="Email" onChange={handleChange} /><br /><br />
            <input name="Age" placeholder="Age" onChange={handleChange} /><br /><br />
            <input name="gender" placeholder="Gender" onChange={handleChange} /><br /><br />
            <input name="bloodgroup" placeholder="Blood Group" onChange={handleChange} /><br /><br />
            <input name="height" placeholder="Height" onChange={handleChange} /><br /><br />
            <input name="weight" placeholder="Weight" onChange={handleChange} /><br /><br />
            <input name="heartrate" placeholder="Heart Rate" onChange={handleChange} /><br /><br />
            <input name="bloodpressure" placeholder="Blood Pressure" onChange={handleChange} /><br /><br />
            <input name="OxygenLevel" placeholder="Oxygen Level" onChange={handleChange} /><br /><br />
            <input name="HealthScore" placeholder="Health Score" onChange={handleChange} /><br /><br />

            <button onClick={savePatient}>
                Save Patient
            </button>
        </div>
    );
}

export default AddPatient;