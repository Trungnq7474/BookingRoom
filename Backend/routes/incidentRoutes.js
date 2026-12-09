const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const { getIncident, deleteIncident, assignIncident, addIncident, receiveIncident, updateIncident } = require("../controllers/incidentController.js");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads"));
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

router.get("/", getIncident);
router.delete("/:incident_id", deleteIncident);
router.put("/:incident_id", assignIncident);
router.post("/", upload.single("image"), addIncident);
router.put("/:incident_id/receive", receiveIncident);
router.put("/:incident_id/update", upload.single("image"), updateIncident);

module.exports = router;