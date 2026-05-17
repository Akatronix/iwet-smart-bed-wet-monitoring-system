import React, { useState } from "react";
import { useUserDataStore } from "@/stores/userDataStore";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import {
  Droplets,
  Thermometer,
  Activity,
  ShieldAlert,
  TrendingDown, // <-- Fixed: Added missing icon import back
  Waves,
  BarChart3,
} from "lucide-react";

// ───────────────────────────────────────────────────────────────
// UTILITY FUNCTIONS
// ───────────────────────────────────────────────────────────────

const cn = (...classes) => classes.filter(Boolean).join(" ");

const getMoistureStatus = (value) => {
  if (value >= 70) return "Too Much Wet";
  if (value >= 25) return "Wet Detected";
  return "Normal";
};

// ───────────────────────────────────────────────────────────────
// UI SUB-COMPONENTS
// ───────────────────────────────────────────────────────────────

const Card = ({ children, className, onClick }) => (
  <div
    onClick={onClick}
    className={cn(
      "bg-white border border-slate-200 rounded-2xl shadow-sm backdrop-blur-sm",
      "hover:shadow-lg hover:border-slate-300 transition-all duration-300",
      onClick && "cursor-pointer",
      className,
    )}
  >
    {children}
  </div>
);

const Badge = ({ children, variant = "default", className }) => {
  const variants = {
    default: "bg-slate-100 text-slate-700",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    danger: "bg-red-100 text-red-700",
    info: "bg-sky-100 text-sky-700",
  };
  return (
    <span
      className={cn(
        "px-2.5 py-0.5 rounded-full text-xs font-semibold",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
};

// ───────────────────────────────────────────────────────────────
// MAIN DASHBOARD
// ───────────────────────────────────────────────────────────────

const IWetDashboard = () => {
  // Pull live values from global Zustand store
  const { hardwareData, chartData } = useUserDataStore();

  // Safety fallbacks if store data is loading or missing
  const currentMoisture = hardwareData?.moisture ?? 0;
  const currentTemp = hardwareData?.temperature ?? 0;
  const currentHumidity = hardwareData?.humidity ?? 0;
  const sensorId = hardwareData?.hardwareId ?? "Offline";

  // Wet Alert States based on your strict thresholds
  const moistureStatus = getMoistureStatus(currentMoisture);
  const isTooMuchWet = currentMoisture >= 70;
  const isWetDetected = currentMoisture >= 25 && currentMoisture < 70;

  // Format chart time strings safely if data relies on ISO timestamps
  const formattedChartData =
    chartData?.map((item) => ({
      ...item,
      time: item.timestamp
        ? new Date(item.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })
        : item.time,
      temp: item.temperature ?? item.temp,
    })) || [];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ─── MAIN CONTENT ─── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Warning Alert Header: Wet Detected */}
        {isWetDetected && (
          <div className="bg-linear-to-r from-amber-500 to-orange-500 rounded-2xl p-4 flex items-center gap-4 text-white shadow-lg shadow-amber-200">
            <div className="p-2.5 bg-white/20 rounded-xl">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg">Wetness Detected</h3>
              <p className="text-amber-100 text-sm">
                Sensor has registered a wet event ({currentMoisture.toFixed(0)}
                %) — Monitoring status.
              </p>
            </div>
          </div>
        )}

        {/* Danger Alert Header: Too Much Wet */}
        {isTooMuchWet && (
          <div className="bg-linear-to-r from-red-500 to-rose-600 rounded-2xl p-4 flex items-center gap-4 text-white shadow-lg shadow-red-200">
            <div className="p-2.5 bg-white/20 rounded-xl">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg">Critical Saturation Alert</h3>
              <p className="text-rose-100 text-sm">
                Severe level: Too much wet detected (
                {currentMoisture.toFixed(0)}%) — Immediate action required.
              </p>
            </div>
          </div>
        )}

        {/* ─── LIVE STATUS CARDS ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Moisture Card */}
          <Card className="p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-blue-50 to-transparent rounded-bl-full -mr-8 -mt-8" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "p-2 rounded-lg",
                      isTooMuchWet
                        ? "bg-red-500"
                        : isWetDetected
                          ? "bg-amber-500"
                          : "bg-emerald-500",
                    )}
                  >
                    <Droplets className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">
                    Moisture
                  </span>
                </div>
                <Badge
                  variant={
                    isTooMuchWet
                      ? "danger"
                      : isWetDetected
                        ? "warning"
                        : "success"
                  }
                >
                  {moistureStatus}
                </Badge>
              </div>
              <div className="flex items-end gap-2">
                <span
                  className={cn(
                    "text-4xl font-bold tracking-tight",
                    isTooMuchWet
                      ? "text-red-600"
                      : isWetDetected
                        ? "text-amber-600"
                        : "text-emerald-600",
                  )}
                >
                  {currentMoisture.toFixed(0)}
                </span>
                <span className="text-lg text-slate-400 font-medium mb-1">
                  %
                </span>
              </div>
              <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    isTooMuchWet
                      ? "bg-red-500"
                      : isWetDetected
                        ? "bg-amber-500"
                        : "bg-emerald-500",
                  )}
                  style={{ width: `${Math.min(currentMoisture, 100)}%` }}
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Alerts: Wet &ge; 25% · Critical &ge; 70% · ID: {sensorId}
              </p>
            </div>
          </Card>

          {/* Temperature Card */}
          <Card className="p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-rose-50 to-transparent rounded-bl-full -mr-8 -mt-8" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-rose-500">
                    <Thermometer className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">
                    Body Temp
                  </span>
                </div>
                <Badge variant={currentTemp > 37.5 ? "warning" : "success"}>
                  {currentTemp > 37.5 ? "Elevated" : "Normal"}
                </Badge>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-slate-900 tracking-tight">
                  {currentTemp.toFixed(1)}
                </span>
                <span className="text-lg text-slate-400 font-medium mb-1">
                  °C
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-xs text-slate-400">
                  Stable · Range: 36.0–37.5°C
                </span>
              </div>
            </div>
          </Card>

          {/* Humidity Card */}
          <Card className="p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-cyan-50 to-transparent rounded-bl-full -mr-8 -mt-8" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-cyan-500">
                    <Waves className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">
                    Humidity
                  </span>
                </div>
                <Badge variant={currentHumidity > 70 ? "warning" : "info"}>
                  {currentHumidity > 70 ? "High" : "Normal"}
                </Badge>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-slate-900 tracking-tight">
                  {currentHumidity.toFixed(0)}
                </span>
                <span className="text-lg text-slate-400 font-medium mb-1">
                  %
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                <TrendingDown className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-xs text-slate-400">
                  Room ambient monitoring
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* ─── MOISTURE TIMELINE CHART ─── */}
        <div className="grid grid-cols-1 gap-6">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-indigo-500" />
                  Moisture Timeline
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Real-time sensor readings over time
                </p>
              </div>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={formattedChartData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="colorMoisture"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#6366f1"
                        stopOpacity={0.15}
                      />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f1f5f9"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="time"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    dy={8}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    domain={[0, 100]}
                    dx={-8}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                    formatter={(value) => [`${value}%`, "Moisture"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="moisture"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    fill="url(#colorMoisture)"
                    dot={{
                      r: 3,
                      fill: "#6366f1",
                      strokeWidth: 2,
                      stroke: "#fff",
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* ─── TEMPERATURE & HUMIDITY CHART ─── */}
        <div className="grid grid-cols-1 gap-6">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-indigo-500" />
                  Temperature & Humidity
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Correlated environmental readings
                </p>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={formattedChartData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorTemp2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient
                      id="colorHumidity"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f1f5f9"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="time"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    dy={8}
                  />
                  <YAxis
                    yAxisId="left"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    dx={-8}
                    domain={[20, 45]}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    dx={8}
                    domain={[0, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="temp"
                    stroke="#f43f5e"
                    strokeWidth={2}
                    fill="url(#colorTemp2)"
                    dot={false}
                  />
                  <Area
                    yAxisId="right"
                    type="monotone"
                    dataKey="humidity"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    fill="url(#colorHumidity)"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default IWetDashboard;
