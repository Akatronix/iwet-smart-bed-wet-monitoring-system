const BedSensor = require("../../models/meter/meter.model");
const User = require("../../models/user/user.model");

async function createBedSensor(req, res) {
  const userId = req.user.userId;
  const { hardwareID } = req.body;

  // Validation
  if (
    !hardwareID ||
    typeof hardwareID !== "string" ||
    hardwareID.trim() === ""
  ) {
    return res.status(400).json({ message: "A valid hardware ID is required" });
  }

  try {
    // 1. Check if user exists
    const existingUser = await User.findById(userId);
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // 2. Check if THIS USER already has a sensor assigned
    const userAlreadyHasSensor = await BedSensor.findOne({ userId: userId });
    if (userAlreadyHasSensor) {
      return res.status(400).json({
        message:
          "You have already registered a sensor. You cannot register more than one.",
      });
    }

    // 3. Check if this specific hardwareID is already registered to SOMEONE ELSE
    const hardwareTaken = await BedSensor.findOne({ hardwareId: hardwareID });
    if (hardwareTaken) {
      return res.status(400).json({
        message: "This hardware ID is already in use by another account.",
      });
    }

    // 4. Create new sensor (Updated fields for iWet Dashboard)
    const newSensor = new BedSensor({
      userId: userId,
      hardwareId: hardwareID,
      // Bed Monitoring Metrics
      moisture: 0, // Percentage
      temperature: 0, // Celsius
      humidity: 0, // Percentage
      battery: 100, // Percentage (Full charge by default)
      // Removed: ph, nitrogen, phosphorus, potassium (Agriculture fields)
    });

    await newSensor.save();

    // 5. Update user profile
    existingUser.hardwareID = hardwareID;
    await existingUser.save();

    const myUserDataInfo = {
      username: existingUser.username,
      email: existingUser.email,
      hardwareID: existingUser.hardwareID || null,
    };

    return res.status(201).json({
      message: "Bed sensor registered successfully",
      sensor: newSensor,
      user: myUserDataInfo,
    });
  } catch (error) {
    console.error("Error creating bed sensor data:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { createBedSensor };
