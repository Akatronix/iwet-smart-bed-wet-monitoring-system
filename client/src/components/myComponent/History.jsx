import {
  AlertTriangle,
  Droplets,
  Clock,
  Thermometer,
  Activity,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";
import Card from "@/components/ui/Card";
import { useUserDataStore } from "@/stores/userDataStore";
import { useMemo } from "react";

const HistoryContent = () => {
  const { historyData } = useUserDataStore();

  const transformedHistoryData = useMemo(() => {
    if (
      !historyData ||
      !Array.isArray(historyData) ||
      historyData.length === 0
    ) {
      return [];
    }

    return historyData.map((item) => {
      const date = new Date(item.timestamp);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      let dateLabel;
      if (date.toDateString() === today.toDateString()) {
        dateLabel = "Today";
      } else if (date.toDateString() === yesterday.toDateString()) {
        dateLabel = "Yesterday";
      } else {
        dateLabel = date.toLocaleDateString();
      }

      const time = `${date
        .getHours()
        .toString()
        .padStart(
          2,
          "0",
        )}:${date.getMinutes().toString().padStart(2, "0")}:${date
        .getSeconds()
        .toString()
        .padStart(2, "0")}`;

      // iWet-themed icons based on event type
      let Icon = Droplets; // Default icon
      const title = item.title ? item.title.toLowerCase() : "";

      if (title.includes("moisture") || title.includes("wet")) {
        Icon = Droplets;
      } else if (
        title.includes("temperature") ||
        title.includes("temp") ||
        title.includes("body")
      ) {
        Icon = Thermometer;
      } else if (
        title.includes("system") ||
        title.includes("calibrated") ||
        title.includes("battery")
      ) {
        Icon = Activity;
      } else if (title.includes("resolved") || title.includes("dry")) {
        Icon = ShieldCheck;
      } else if (
        title.includes("alert") ||
        title.includes("critical") ||
        title.includes("threshold")
      ) {
        Icon = AlertTriangle;
      } else if (title.includes("warning")) {
        Icon = ShieldAlert;
      }

      // Determine type based on title
      let type = "info"; // Default type
      if (title.includes("resolved") || title.includes("dry")) {
        type = "success";
      } else if (title.includes("critical") || title.includes("wet detected")) {
        type = "error";
      } else if (title.includes("warning")) {
        type = "warning";
      }

      return {
        id: item._id,
        time,
        date: dateLabel,
        event: item.title || "Unknown Event",
        details: item.description || "No details available",
        type,
        icon: Icon,
      };
    });
  }, [historyData]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Event History</h2>
          <p className="text-sm text-slate-500 mt-1">
            Track all bed monitoring activities and sensor alerts
          </p>
        </div>
      </div>

      {/* History List */}
      <Card className="overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-semibold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-500" />
            Recent Events
          </h3>
        </div>

        {transformedHistoryData.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {transformedHistoryData.map((item) => {
              const Icon = item.icon;

              // iWet-themed colors (Indigo/Slate base)
              let iconColorClass = "text-indigo-600 bg-indigo-50";
              if (item.type === "success") {
                iconColorClass = "text-emerald-600 bg-emerald-50";
              } else if (item.type === "error") {
                iconColorClass = "text-rose-600 bg-rose-50";
              } else if (item.type === "warning") {
                iconColorClass = "text-amber-600 bg-amber-50";
              }

              return (
                <div
                  key={item.id}
                  className="p-4 hover:bg-slate-50 transition-colors flex items-start gap-4"
                >
                  <div
                    className={`p-2.5 rounded-xl shrink-0 ${iconColorClass}`}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-900 text-sm">
                          {item.event}
                        </p>
                        <p className="text-sm text-slate-500 mt-0.5">
                          {item.details}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {item.time}
                      </span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-8 text-center text-slate-500">
            <Droplets className="mx-auto h-12 w-12 text-slate-300 mb-3" />
            <h3 className="text-lg font-medium text-slate-900 mb-1">
              No history data
            </h3>
            <p className="text-sm text-slate-500">
              No sensor events have been recorded yet.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default HistoryContent;
