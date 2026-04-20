import type { Metadata } from "next";
import Link from "next/link";
import {
  Download,
  Monitor,
  CheckCircle,
  Package,
  Clock,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Download",
  description: "Download the latest version of Automator for Windows.",
};

const CURRENT_VERSION = "1.0.0";
const RELEASE_DATE = "April 20, 2025";

const systemRequirements = [
  { label: "OS", value: "Windows 10 or Windows 11 (64-bit)" },
  { label: "Runtime", value: ".NET 8 Desktop Runtime (included in installer)" },
  { label: "RAM", value: "4 GB minimum, 8 GB recommended" },
  { label: "Disk", value: "200 MB free disk space" },
  { label: "Network", value: "Internet connection for token validation" },
];

const changelog = [
  {
    version: "1.0.0",
    date: "April 20, 2025",
    tag: "Latest",
    changes: [
      "Initial public release",
      "PDF invoice parsing with automatic field extraction",
      "Bank statement (izvod) conversion to XML",
      "Watch folder mode with real-time processing",
      "MEF and SEF XML output format support",
      "Multi-company configuration",
      "System tray background mode",
      "Auto-update notifications",
    ],
  },
];

export default function DownloadPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Package className="h-3 w-3 mr-1" />
            v{CURRENT_VERSION} — {RELEASE_DATE}
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Download Automator
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            The latest stable release for Windows. Includes .NET 8 runtime — no separate
            install needed.
          </p>
        </div>

        {/* Main download card */}
        <div className="rounded-2xl border border-primary-600/40 bg-primary-600/10 p-8 mb-8 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-600/20 border border-primary-600/30 mb-6">
            <Monitor className="h-8 w-8 text-primary-400" />
          </div>

          <h2 className="text-2xl font-bold text-white mb-1">
            Automator Setup {CURRENT_VERSION}
          </h2>
          <p className="text-slate-400 text-sm mb-6">
            Windows installer &bull; ~45 MB &bull; Includes .NET 8 runtime
          </p>

          <a
            href={`/api/download/latest`}
            className="inline-flex"
          >
            <Button size="xl" className="gap-3 text-base">
              <Download className="h-5 w-5" />
              Download Automator-Setup-{CURRENT_VERSION}.exe
            </Button>
          </a>

          <p className="mt-4 text-xs text-slate-500">
            By downloading you agree to the Terms of Service. SHA-256 checksum available
            below.
          </p>
        </div>

        {/* Trial CTA */}
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/40 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-white">Need an API token first?</p>
              <p className="text-sm text-slate-400">
                Start a free 14-day trial to get your token before installing.
              </p>
            </div>
          </div>
          <Link href="/trial" className="shrink-0">
            <Button variant="outline" size="sm">
              Get free trial token
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* System requirements */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Monitor className="h-5 w-5 text-primary-400" />
            System requirements
          </h2>
          <div className="rounded-xl border border-slate-700/50 bg-slate-800/40 overflow-hidden">
            {systemRequirements.map((req, i) => (
              <div
                key={req.label}
                className={`flex items-center justify-between px-5 py-3.5 text-sm ${
                  i < systemRequirements.length - 1 ? "border-b border-slate-700/50" : ""
                }`}
              >
                <span className="text-slate-400 font-medium w-24">{req.label}</span>
                <span className="text-slate-200 text-right">{req.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Changelog */}
        <section>
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary-400" />
            Release notes
          </h2>
          <div className="space-y-6">
            {changelog.map((release) => (
              <div
                key={release.version}
                className="rounded-xl border border-slate-700/50 bg-slate-800/40 p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-lg font-bold text-white">v{release.version}</span>
                  {release.tag === "Latest" && <Badge variant="success">Latest</Badge>}
                  <span className="text-sm text-slate-400 ml-auto">{release.date}</span>
                </div>
                <ul className="space-y-2">
                  {release.changes.map((change) => (
                    <li key={change} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                      {change}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
