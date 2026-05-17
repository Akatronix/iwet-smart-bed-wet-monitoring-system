import React, { useState } from "react";
import { Droplets, Save, Plus, Zap, Cpu } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { toast } from "sonner";
import api from "@/services/api";
import { useAuthStore } from "@/stores/userStore";

const HardwareResigter = () => {
  const [formData, setFormData] = useState({
    hardwareID: "",
  });

  const setNewAuth = useAuthStore((state) => state.setNewAuth);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setError("");
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!formData.hardwareID.trim()) {
      setError("Please enter a device ID");
      toast.error("Please enter a device ID");
      return;
    }

    const formDataToSend = {
      hardwareID: formData.hardwareID.trim(),
    };

    try {
      setLoading(true);
      const response = await api.post("/meter/create", formDataToSend);

      if (response.status === 201) {
        const { accessToken, user } = response.data;
        toast.success("Sensor registered successfully");
        setFormData({
          hardwareID: "",
        });

        setLoading(false);
        setNewAuth(user);
        window.location.href = "/";
      } else {
        setLoading(false);
        toast.error("Failed to register sensor");
      }
    } catch (error) {
      setLoading(false);
      const errorMessage =
        error.response?.data?.message || "An error occurred. Please try again.";
      toast.error(errorMessage);
      setError(errorMessage);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Branding Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-3 rounded-2xl bg-indigo-50 mb-4">
            <Zap className="w-8 h-8 text-indigo-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            Register New Sensor
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Add a new bed monitoring device to your smart network
          </p>
        </div>

        {/* Form Card */}
        <Card className="p-6 space-y-5">
          <form onSubmit={handleFormSubmit}>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Device ID
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={formData.hardwareID}
                  onChange={(e) => handleChange("hardwareID", e.target.value)}
                  className="w-full py-3 my-4 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="e.g. IWET-SENSOR-01"
                />
              </div>
              {error && <p className="text-rose-500 text-xs my-2">{error}</p>}
            </div>

            <Button
              className="w-full py-3 !bg-indigo-600 hover:!bg-indigo-700 text-white shadow-lg shadow-indigo-200"
              type="submit"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register Sensor"}
              <Plus size={18} />
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default HardwareResigter;
