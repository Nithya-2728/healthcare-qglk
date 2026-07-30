const express = require("express");
const cors = require("cors");
const catalyst = require("zcatalyst-sdk-node");

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.send("HealthTwin AI Backend Running 🚀");
});

// Get Patients
app.get("/patients", async (req, res) => {
    try {
        const catalystApp = catalyst.initialize(req);
        const zcql = catalystApp.zcql();

        const result = await zcql.executeZCQLQuery(
            "SELECT * FROM Patients"
        );

        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

const PORT = process.env.X_ZOHO_CATALYST_LISTEN_PORT || 9000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});