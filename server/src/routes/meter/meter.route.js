const express = require("express");
const {
  createBedSensor,
} = require("../../controllers/meter/createMeter.controller");
const {
  hardwareData,
} = require("../../controllers/meter/hardwareData.controller");

const { verifyUser } = require("../../middlewares/VerifyUser");

const router = express.Router();

router.post("/create", verifyUser, createBedSensor);
router.post("/hardware", hardwareData);

module.exports = router;
