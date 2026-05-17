const BedSensor = require("../../models/meter/meter.model"); // Update path if needed

async function hardwareData(req, res) {
  // 1. Destructure the bed sensor-specific fields from the request body
  const { hardwareID, moisture, temperature, humidity } = req.body;

  // 2. Validation: Hardware ID is essential
  if (
    !hardwareID ||
    typeof hardwareID !== "string" ||
    hardwareID.trim() === ""
  ) {
    return res.status(400).json({ message: "Valid Hardware ID is required" });
  }

  try {
    // 3. Prepare the real-time values for the top-level document
    const updateValues = {
      moisture: moisture ?? 0,
      temperature: temperature ?? 0,
      humidity: humidity ?? 0,
    };

    // 4. Create the new chart entry for time-series tracking
    const newChartEntry = {
      timestamp: new Date(),
      ...updateValues,
    };

    // 5. Build DYNAMIC, meaningful history logs based on thresholds
    let historyEntry = {
      timestamp: new Date(),
      title: "System Status: Normal",
      description: `The system baseline is completely dry (${updateValues.moisture}% moisture). Core body temp is stable at ${updateValues.temperature}°C.`,
      type: "success",
    };

    if (updateValues.moisture >= 70) {
      historyEntry = {
        timestamp: new Date(),
        title: "Critical Saturation Alert",
        description: `CRITICAL: Severe moisture saturation detected! Sensor registered a high level of ${updateValues.moisture}%. Immediate check required.`,
        type: "danger",
      };
    } else if (updateValues.moisture >= 25) {
      historyEntry = {
        timestamp: new Date(),
        title: "Wetness Detected Warning",
        description: `WARNING: Fluid/wetness has been detected on the surface (${updateValues.moisture}% moisture). Monitoring ambient humidity at ${updateValues.humidity}%.`,
        type: "warning",
      };
    }

    // 6. Build the MongoDB update query
    const updateQuery = {
      $set: updateValues,
      $push: {
        chartData: {
          $each: [newChartEntry],
          $slice: -50, // Keep the last 50 readings for charts
          $sort: { timestamp: 1 }, // Keep chronological order
        },
        history: {
          $each: [historyEntry],
          $slice: -100, // Keep the last 100 entries for history logs
          $sort: { timestamp: -1 }, // Keep newest history entry first
        },
      },
    };

    // 7. Find and Update (using 'hardwareId' to match your schema)
    const updatedSensor = await BedSensor.findOneAndUpdate(
      { hardwareId: hardwareID },
      updateQuery,
      { new: true, runValidators: true },
    );

    if (!updatedSensor) {
      return res.status(404).json({ message: "Device not found." });
    }

    // 8. Success Response
    return res.status(200).json({
      message: "Bed sensor data updated successfully",
      currentStatus: historyEntry.title,
      updatedFields: updateValues,
      lastUpdated: updatedSensor.updatedAt,
    });
  } catch (error) {
    console.error("Error updating bed sensor hardware data:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = {
  hardwareData,
};
