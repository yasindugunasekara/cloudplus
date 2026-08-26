"use client";

import { useState, useEffect } from "react";
import {
  Server,
  Plus,
  RefreshCw,
  Activity,
  X,
  Globe,
  Tag,
  Wifi,
  Search,
  LayoutGrid,
  List,
} from "lucide-react";
import { Button, Input } from "@/components/ui";
import ServerWidget from "@/components/ServerWidget";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import DOMPurify from "dompurify";

// ─── Validation Schema ──────────────────────────────────────────────────────
const serverSchema = z.object({
  name: z.string().min(3, "Server name must be at least 3 characters").max(50, "Server name too long"),
  ip: z.string().min(1, "IP address or host is required").refine(
    (val) => {
      // Basic validation for IP or domain
      const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
      const domainRegex = /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      return ipRegex.test(val) || domainRegex.test(val);
    },
    { message: "Must be a valid IP address or domain" }
  ),
  region: z.string().min(1, "Region is required"),
});

// ─── Mock Data ──────────────────────────────────────────────────────────────
// This simulates the API response. Replace with useServers() hook when backend is ready.
const MOCK_SERVERS = [
  {
    id: "1",
    name: "web-prod-01",
    ip: "54.210.32.105",
    host: "ec2-54-210-32-105.compute-1.amazonaws.com",
    status: "online",
    cpu: 42,
    memory: 61,
    disk: 48,
    uptime: "14 days",
    uptimePercent: 99.9,
    region: "us-east-1",
  },
  {
    id: "2",
    name: "api-prod-01",
    ip: "18.205.88.214",
    host: "ec2-18-205-88-214.compute-1.amazonaws.com",
    status: "online",
    cpu: 78,
    memory: 85,
    disk: 32,
    uptime: "7 days",
    uptimePercent: 99.7,
    region: "us-east-1",
  },
  {
    id: "3",
    name: "worker-prod-01",
    ip: "35.180.12.67",
    host: "ec2-35-180-12-67.eu-west-3.compute.amazonaws.com",
    status: "warning",
    cpu: 91,
    memory: 72,
    disk: 55,
    uptime: "3 days",
    uptimePercent: 98.2,
    region: "eu-west-3",
  },
  {
    id: "4",
    name: "db-prod-01",
    ip: "13.233.45.120",
    host: "ec2-13-233-45-120.ap-south-1.compute.amazonaws.com",
    status: "online",
    cpu: 25,
    memory: 48,
    disk: 67,
    uptime: "30 days",
    uptimePercent: 99.99,
    region: "ap-south-1",
  },
];

export default function DashboardPage() {
  const [servers, setServers] = useState(MOCK_SERVERS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(serverSchema),
    defaultValues: {
      name: "",
      ip: "",
      region: "us-east-1",
    },
  });

  const filteredServers = servers.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.ip.includes(searchQuery) ||
      s.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const onlineCount = servers.filter((s) => s.status === "online").length;
  const warningCount = servers.filter((s) => s.status === "warning").length;
  const offlineCount = servers.filter((s) => s.status === "offline").length;
  const avgCpu = Math.round(servers.reduce((acc, s) => acc + s.cpu, 0) / (servers.length || 1));
  const avgMemory = Math.round(servers.reduce((acc, s) => acc + s.memory, 0) / (servers.length || 1));

  function onSubmit(data) {
    // Sanitize inputs to prevent XSS
    const sanitizedData = {
      name: DOMPurify.sanitize(data.name),
      ip: DOMPurify.sanitize(data.ip),
      region: DOMPurify.sanitize(data.region),
    };

    const server = {
      id: Date.now().toString(),
      ...sanitizedData,
      host: `ec2-${sanitizedData.ip.replace(/\./g, "-")}.compute.amazonaws.com`,
      status: "online",
      cpu: Math.floor(Math.random() * 60) + 10,
      memory: Math.floor(Math.random() * 50) + 30,
      disk: Math.floor(Math.random() * 40) + 20,
      uptime: "Just now",
      uptimePercent: 100,
    };
    
    setServers((prev) => [server, ...prev]);
    reset();
    setShowAddModal(false);
  }

  function handleDeleteServer(id) {
    setServers((prev) => prev.filter((s) => s.id !== id));
  }

  function handleRefresh() {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setServers((prev) =>
        prev.map((s) => ({
          ...s,
          cpu: Math.min(100, Math.max(5, s.cpu + Math.floor(Math.random() * 20) - 10)),
          memory: Math.min(100, Math.max(5, s.memory + Math.floor(Math.random() * 10) - 5)),
          disk: Math.min(100, Math.max(5, s.disk + Math.floor(Math.random() * 4) - 2)),
        }))
      );
      setRefreshing(false);
    }, 800);
  }

  return (
    <div className="page-transition space-y-8">
      {/* ─── Header ────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted mt-1">
            Monitor your EC2 instances in real-time
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <Button size="sm" onClick={() => setShowAddModal(true)}>
            <Plus className="w-4 h-4" />
            Add Server
          </Button>
        </div>
      </div>

      {/* ─── Summary Cards ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass rounded-2xl p-5 group hover:border-green-500/30 transition-all duration-300">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-muted uppercase tracking-wider">Online</span>
            <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
              <Wifi className="w-4 h-4 text-green-400" />
            </div>
          </div>
          <div className="text-3xl font-bold text-green-400">{onlineCount}</div>
          <p className="text-xs text-muted mt-1">of {servers.length} servers</p>
        </div>

        <div className="glass rounded-2xl p-5 group hover:border-yellow-500/30 transition-all duration-300">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-muted uppercase tracking-wider">Warnings</span>
            <div className="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center">
              <Activity className="w-4 h-4 text-yellow-400" />
            </div>
          </div>
          <div className="text-3xl font-bold text-yellow-400">{warningCount}</div>
          <p className="text-xs text-muted mt-1">need attention</p>
        </div>

        <div className="glass rounded-2xl p-5 group hover:border-orange-500/30 transition-all duration-300">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-muted uppercase tracking-wider">Avg CPU</span>
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
              <Activity className="w-4 h-4 text-orange-400" />
            </div>
          </div>
          <div className="text-3xl font-bold text-orange-400">{avgCpu}%</div>
          <p className="text-xs text-muted mt-1">across all servers</p>
        </div>

        <div className="glass rounded-2xl p-5 group hover:border-blue-500/30 transition-all duration-300">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-muted uppercase tracking-wider">Avg Memory</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Activity className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <div className="text-3xl font-bold text-blue-400">{avgMemory}%</div>
          <p className="text-xs text-muted mt-1">across all servers</p>
        </div>
      </div>

      {/* ─── Search Bar ────────────────────────────────────────────────── */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
          <input
            type="text"
            placeholder="Search servers by name, IP, or region..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-border rounded-xl text-foreground placeholder:text-muted/50 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200 text-sm"
          />
        </div>
        <span className="text-sm text-muted">
          {filteredServers.length} server{filteredServers.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ─── Server Grid ───────────────────────────────────────────────── */}
      {filteredServers.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServers.map((server) => (
            <ServerWidget
              key={server.id}
              server={server}
              onDelete={handleDeleteServer}
            />
          ))}
        </div>
      ) : (
        <div className="glass rounded-2xl p-12 text-center">
          <Server className="w-12 h-12 text-muted/30 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {searchQuery ? "No servers found" : "No servers yet"}
          </h3>
          <p className="text-sm text-muted mb-6 max-w-sm mx-auto">
            {searchQuery
              ? "Try adjusting your search query."
              : "Add your first EC2 instance to start monitoring its metrics."}
          </p>
          {!searchQuery && (
            <Button onClick={() => setShowAddModal(true)}>
              <Plus className="w-4 h-4" />
              Add Your First Server
            </Button>
          )}
        </div>
      )}

      {/* ─── Add Server Modal ──────────────────────────────────────────── */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          />

          {/* Modal */}
          <div className="relative glass rounded-2xl p-8 w-full max-w-lg glow-orange animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-foreground">Add Server</h2>
                <p className="text-sm text-muted mt-1">
                  Register a new EC2 instance to monitor
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 rounded-lg hover:bg-white/5 text-muted hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="name" className="block text-sm font-medium text-foreground/80">
                  Server Name
                </label>
                <div className="relative">
                  <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                  <input
                    id="name"
                    type="text"
                    placeholder="e.g., web-prod-02"
                    {...register("name")}
                    className={`w-full pl-10 pr-4 py-2.5 bg-white/5 border rounded-xl text-foreground placeholder:text-muted/50 focus:ring-2 transition-all duration-200 text-sm ${
                      errors.name
                        ? "border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20"
                        : "border-border focus:border-orange-500/50 focus:ring-orange-500/20"
                    }`}
                  />
                </div>
                {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ip" className="block text-sm font-medium text-foreground/80">
                  IP Address / Host
                </label>
                <div className="relative">
                  <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                  <input
                    id="ip"
                    type="text"
                    placeholder="e.g., 54.210.32.105"
                    {...register("ip")}
                    className={`w-full pl-10 pr-4 py-2.5 bg-white/5 border rounded-xl text-foreground placeholder:text-muted/50 focus:ring-2 transition-all duration-200 text-sm ${
                      errors.ip
                        ? "border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20"
                        : "border-border focus:border-orange-500/50 focus:ring-orange-500/20"
                    }`}
                  />
                </div>
                {errors.ip && <p className="text-xs text-red-400 mt-1">{errors.ip.message}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="region" className="block text-sm font-medium text-foreground/80">
                  AWS Region
                </label>
                <select
                  id="region"
                  {...register("region")}
                  className={`w-full px-4 py-2.5 bg-white/5 border rounded-xl text-foreground focus:ring-2 transition-all duration-200 text-sm appearance-none cursor-pointer ${
                    errors.region
                      ? "border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20"
                      : "border-border focus:border-orange-500/50 focus:ring-orange-500/20"
                  }`}
                >
                  <option value="us-east-1">US East (N. Virginia)</option>
                  <option value="us-west-2">US West (Oregon)</option>
                  <option value="eu-west-1">EU (Ireland)</option>
                  <option value="eu-west-3">EU (Paris)</option>
                  <option value="ap-south-1">Asia Pacific (Mumbai)</option>
                  <option value="ap-southeast-1">Asia Pacific (Singapore)</option>
                  <option value="ap-northeast-1">Asia Pacific (Tokyo)</option>
                </select>
                {errors.region && <p className="text-xs text-red-400 mt-1">{errors.region.message}</p>}
              </div>

              <div className="code-block p-4 text-xs">
                <p className="text-muted mb-2">After adding, install the agent on your instance:</p>
                <pre className="text-orange-300/90">
                  <code>{`curl -sSL https://get.cloudpulse.dev | sudo bash`}</code>
                </pre>
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  <Plus className="w-4 h-4" />
                  Add Server
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
