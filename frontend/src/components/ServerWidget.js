"use client";

import { Cpu, MemoryStick, HardDrive, Clock, Trash2, Circle, Server } from "lucide-react";

function MetricGauge({ label, value, icon: Icon, color, unit = "%" }) {
  const numericValue = parseFloat(value) || 0;
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (numericValue / 100) * circumference;

  const colorMap = {
    orange: { stroke: "#f97316", bg: "rgba(249,115,22,0.1)", text: "text-orange-400" },
    blue: { stroke: "#3b82f6", bg: "rgba(59,130,246,0.1)", text: "text-blue-400" },
    green: { stroke: "#22c55e", bg: "rgba(34,197,94,0.1)", text: "text-green-400" },
    purple: { stroke: "#a855f7", bg: "rgba(168,85,247,0.1)", text: "text-purple-400" },
  };

  const c = colorMap[color] || colorMap.orange;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-[72px] h-[72px]">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
          <circle
            cx="32" cy="32" r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="5"
          />
          <circle
            cx="32" cy="32" r={radius}
            fill="none"
            stroke={c.stroke}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
            style={{ filter: `drop-shadow(0 0 6px ${c.stroke}40)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-sm font-bold ${c.text}`}>
            {numericValue}{unit}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1.5 text-xs text-muted">
        <Icon className="w-3 h-3" />
        <span>{label}</span>
      </div>
    </div>
  );
}

export default function ServerWidget({ server, onDelete }) {
  const statusColor = server.status === "online"
    ? "text-green-400"
    : server.status === "warning"
      ? "text-yellow-400"
      : "text-red-400";

  const statusDot = server.status === "online"
    ? "bg-green-400 shadow-green-400/50"
    : server.status === "warning"
      ? "bg-yellow-400 shadow-yellow-400/50"
      : "bg-red-400 shadow-red-400/50";

  return (
    <div className="group relative glass rounded-2xl p-5 hover:border-orange-500/30 transition-all duration-300 hover:glow-orange overflow-hidden">
      {/* Top glow accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 flex items-center justify-center border border-orange-500/20">
            <Server className="w-5 h-5 text-orange-400" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-sm">{server.name}</h3>
            <p className="text-xs text-muted mt-0.5">{server.ip || server.host}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`flex items-center gap-1.5 text-xs font-medium ${statusColor}`}>
            <span className={`w-2 h-2 rounded-full ${statusDot} shadow-sm`} />
            {server.status}
          </span>
          {onDelete && (
            <button
              onClick={() => onDelete(server.id)}
              className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-500/10 text-muted hover:text-red-400 transition-all duration-200 cursor-pointer"
              title="Remove server"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-4 gap-2">
        <MetricGauge label="CPU" value={server.cpu} icon={Cpu} color="orange" />
        <MetricGauge label="Memory" value={server.memory} icon={MemoryStick} color="blue" />
        <MetricGauge label="Disk" value={server.disk} icon={HardDrive} color="green" />
        <MetricGauge label="Uptime" value={server.uptimePercent || 99} icon={Clock} color="purple" />
      </div>

      {/* Uptime text */}
      <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <Clock className="w-3 h-3" />
          <span>Uptime: {server.uptime || "N/A"}</span>
        </div>
        <span className="text-xs text-muted">{server.region || "us-east-1"}</span>
      </div>
    </div>
  );
}
