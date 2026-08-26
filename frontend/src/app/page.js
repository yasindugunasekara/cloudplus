import Link from "next/link";
import {
  Activity,
  Cpu,
  MemoryStick,
  HardDrive,
  Clock,
  Shield,
  Zap,
  BarChart3,
  Terminal,
  ArrowRight,
  CheckCircle2,
  Server,
  Globe,
  ChevronRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="group relative glass rounded-2xl p-6 hover:border-orange-500/30 transition-all duration-300 hover:glow-orange overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 flex items-center justify-center mb-4 border border-orange-500/20 group-hover:border-orange-500/40 transition-colors duration-300">
        <Icon className="w-6 h-6 text-orange-400" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description, code }) {
  return (
    <div className="relative flex gap-4 sm:gap-6">
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-lg shadow-orange-500/25 shrink-0">
          {number}
        </div>
        <div className="w-px h-full bg-gradient-to-b from-orange-500/30 to-transparent mt-3" />
      </div>
      <div className="pb-10 sm:pb-12 min-w-0 flex-1">
        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-xs sm:text-sm text-muted leading-relaxed mb-4">{description}</p>
        {code && (
          <div className="code-block p-3 sm:p-4 text-[11px] sm:text-sm overflow-x-auto">
            <pre className="text-orange-300/90 whitespace-pre-wrap break-all sm:whitespace-pre sm:break-normal">
              <code>{code}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

function StatBlock({ value, label }) {
  return (
    <div className="text-center">
      <div className="text-3xl sm:text-4xl font-bold text-gradient-orange">{value}</div>
      <div className="text-sm text-muted mt-1">{label}</div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="bg-mesh bg-grid min-h-screen overflow-x-hidden">
      <Navbar />

      {/* ─── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background orbs */}
        <div className="absolute top-20 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-orange-500/5 rounded-full blur-3xl animate-float pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-52 sm:w-80 h-52 sm:h-80 bg-orange-600/5 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: "3s" }} />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-medium mb-8 animate-fade-in">
            <Activity className="w-3.5 h-3.5" />
            Real-time EC2 Monitoring
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 animate-slide-up">
            Monitor Your EC2
            <br />
            <span className="text-gradient-orange">Instances in Real-Time</span>
          </h1>

          <p className="text-sm sm:text-lg lg:text-xl text-muted max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Install a lightweight agent on your EC2 instances and get instant visibility into CPU, memory, disk usage, and uptime — all from a beautiful dashboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:from-orange-600 hover:to-orange-700 transition-all duration-300"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold glass rounded-xl text-foreground hover:bg-white/10 transition-all duration-300"
            >
              See How it Works
            </a>
          </div>
        </div>

        {/* Hero Metric Preview */}
        <div className="max-w-4xl mx-auto mt-16 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <div className="glass rounded-2xl p-6 sm:p-8 glow-orange">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs text-muted font-mono">cloudpulse — dashboard</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {[
                { label: "CPU", value: "42%", icon: Cpu, color: "text-orange-400" },
                { label: "Memory", value: "61%", icon: MemoryStick, color: "text-blue-400" },
                { label: "Disk", value: "48%", icon: HardDrive, color: "text-green-400" },
                { label: "Uptime", value: "14 days", icon: Clock, color: "text-purple-400" },
              ].map(({ label, value, icon: Icon, color }) => (
                <div
                  key={label}
                  className="glass-light rounded-xl p-4 flex flex-col items-center gap-2"
                >
                  <Icon className={`w-6 h-6 ${color}`} />
                  <span className={`text-2xl font-bold ${color}`}>{value}</span>
                  <span className="text-xs text-muted uppercase tracking-wider">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats ─────────────────────────────────────────────────────── */}
      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
          <StatBlock value="99.9%" label="Uptime SLA" />
          <StatBlock value="<1s" label="Metric Latency" />
          <StatBlock value="5MB" label="Agent Size" />
          <StatBlock value="24/7" label="Monitoring" />
        </div>
      </section>

      {/* ─── Features ──────────────────────────────────────────────────── */}
      <section id="features" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-medium mb-4">
              <Zap className="w-3.5 h-3.5" />
              Features
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Monitor EC2
            </h2>
            <p className="text-sm sm:text-base text-muted max-w-xl mx-auto">
              A complete monitoring solution built for developers who care about performance and reliability.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <FeatureCard
              icon={BarChart3}
              title="Real-Time Metrics"
              description="CPU, memory, disk, and network metrics updated every 30 seconds with beautiful visualisations."
            />
            <FeatureCard
              icon={Shield}
              title="Secure by Default"
              description="JWT-based authentication with token rotation. Your monitoring data stays private and encrypted."
            />
            <FeatureCard
              icon={Zap}
              title="Lightweight Agent"
              description="Under 5MB memory footprint. Our Go-based agent barely touches your instance resources."
            />
            <FeatureCard
              icon={Globe}
              title="Multi-Region Support"
              description="Monitor instances across any AWS region from a single dashboard view."
            />
            <FeatureCard
              icon={Terminal}
              title="One-Line Install"
              description="Get monitoring up and running with a single curl command. No configuration files needed."
            />
            <FeatureCard
              icon={Activity}
              title="Health Checks"
              description="Automatic health monitoring with instant status indicators — online, warning, or offline."
            />
          </div>
        </div>
      </section>

      {/* ─── How It Works / Install Agent ──────────────────────────────── */}
      <section id="how-it-works" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-medium mb-4">
              <Terminal className="w-3.5 h-3.5" />
              How It Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Three Steps to Start Monitoring
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              From sign-up to real-time metrics in under 5 minutes.
            </p>
          </div>

          <div id="install" className="max-w-2xl mx-auto">
            <StepCard
              number="1"
              title="Create Your Account"
              description="Sign up for free and get your unique API key from the dashboard."
            />
            <StepCard
              number="2"
              title="Install the Agent on Your EC2 Instance"
              description="SSH into your EC2 instance and run this one-liner to download and install the CloudPulse agent."
              code={`# SSH into your EC2 instance
ssh -i your-key.pem ec2-user@your-instance-ip

# Install CloudPulse Agent
curl -sSL https://get.cloudpulse.dev | sudo bash -s -- \\
  --api-key YOUR_API_KEY \\
  --server https://api.cloudpulse.dev

# Verify the agent is running
sudo systemctl status cloudpulse-agent`}
            />
            <StepCard
              number="3"
              title="View Metrics in the Dashboard"
              description="Head back to your CloudPulse dashboard. Your server will appear within seconds with live metrics."
            />
          </div>
        </div>
      </section>

      {/* ─── CTA ───────────────────────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center glass rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-16 glow-orange relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-orange-600/5" />
          <div className="relative z-10">
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Ready to Monitor Your Infrastructure?
            </h2>
            <p className="text-muted max-w-lg mx-auto mb-8">
              Join developers who trust CloudPulse to keep their EC2 instances running smoothly.
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:from-orange-600 hover:to-orange-700 transition-all duration-300"
            >
              Start Monitoring Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Footer ────────────────────────────────────────────────────── */}
      <footer className="border-t border-border/50 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-foreground">
              Cloud<span className="text-orange-500">Pulse</span>
            </span>
          </div>
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} CloudPulse. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}