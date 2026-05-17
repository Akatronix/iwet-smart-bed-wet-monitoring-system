import React, { useState } from "react";
import { User, Mail, Save, Lock } from "lucide-react";
import api from "@/services/api";
import { useUserDataStore } from "@/stores/userDataStore";
import { toast } from "sonner";

const UserSettings = () => {
  const { userData } = useUserDataStore();
  const [formData, setFormData] = useState({
    fullName: userData ? userData.username : "",
    email: userData ? userData.email : "",
  });

  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (error) setError("");
  };

  const handleformSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim()) {
      setError("Please fill in all fields");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Please enter a valid email address");
      return;
    }

    const myformData = {
      username: formData.fullName,
      email: formData.email,
    };

    try {
      const response = await api.post("/user/updateUserInfo", myformData);

      if (response.status === 200) {
        setError("");
        // Don't clear the form, keep the data visible as it's now saved
        toast.success("User information updated successfully");
      } else {
        toast.error("Failed to update user information");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while updating information");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Account Settings</h2>
        <p className="text-sm text-slate-500 mt-1">
          Update your profile information
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">
        <form onSubmit={handleformSubmit} className="space-y-6">
          {/* Full Name Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <User className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                className="w-full py-3 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-slate-900 placeholder-slate-400 transition-all"
                placeholder="Enter your full name"
              />
            </div>
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full py-3 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-slate-900 placeholder-slate-400 transition-all"
                placeholder="Enter your email"
              />
            </div>
            {error && (
              <p className="text-rose-500 text-xs mt-2 flex items-center gap-1">
                <Lock className="w-3 h-3" />
                {error}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:shadow-indigo-300 active:scale-[0.98]"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserSettings;
