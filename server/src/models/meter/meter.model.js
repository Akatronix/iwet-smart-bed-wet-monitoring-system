const mongoose = require("mongoose");

const chartDataSchema = new mongoose.Schema(
  {
    timestamp: { type: Date, default: Date.now },
    moisture: { type: Number, default: 0 },
    temperature: { type: Number, default: 0 },
    humidity: { type: Number, default: 0 },
  },
  { _id: false },
);

const historySchema = new mongoose.Schema(
  {
    timestamp: { type: Date, default: Date.now },
    title: { type: String },
    description: { type: String },
    type: { type: String, default: "info" },
  },
  { _id: false },
);

const bedSensorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    hardwareId: {
      type: String,
      required: true,
      unique: true,
    },
    moisture: { type: Number, default: 0 },
    temperature: { type: Number, default: 0 },
    humidity: { type: Number, default: 0 },
    chartData: [chartDataSchema],
    history: [historySchema],
  },
  {
    timestamps: true,
  },
);

const BedSensor = mongoose.model("BedSensor", bedSensorSchema);

module.exports = BedSensor;
