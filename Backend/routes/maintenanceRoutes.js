const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const { getMaintenance, addMaintenance, approveMaintenance, deleteMaintenance, rejectMaintenance, updateMaintenance } = require("../controllers/maintenanceController.js");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads"));
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

router.get("/", getMaintenance);
router.post("/", upload.single("image"), addMaintenance);
router.put("/:maintenance_id", approveMaintenance);
router.delete("/:maintenance_id", deleteMaintenance);
router.put("/:maintenance_id/reject", rejectMaintenance);
router.put("/:maintenance_id/update", upload.single("image"), updateMaintenance);

module.exports = router;