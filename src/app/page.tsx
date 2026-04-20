import Link from "next/link";
import {
  Download,
  Zap,
  FileText,
  RefreshCw,
  CheckCircle,
  ArrowRight,
  Settings,
  FolderOpen,
  Upload,
  Shield,
  Clock,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: FileText,
    title: "PDF → XML in seconds",
    description:
      "Automatically parse PDF invoices and bank statements and convert them to MEF/SEF-compatible XML — no manual data entry.",
  },
  {
    icon: FolderOpen,
    title: "Watch folder automation",
    description:
      "Drop files in a folder and Automator processes them instantly. Works silently in the background as a Windows service.",
  },
  {
    icon: RefreshCw,
    title: "ERP & accounting ready",
    description:
      "Output XML formats supported by Pantheon, Minimax, and other Serbian ERP and accounting platforms.",
  },
  {
    icon: Shield,
    title: "On-premise & private",
    description:
      "All processing happens on your machine. Your financial documents never leave your network.",
  },
  {
    icon: Clock,
    title: "Batch processing",
    description:
      "Process hundreds of invoices at once. Automator handles large volumes without slowing down your system.",
  },
  {
    icon: Building2,
    title: "Multi-company support",
    description:
      "Manage multiple companies from a single installation. Each with its own configuration and output folder.",
  },
];

const steps = [
  {
    step: "01",
    title: "Install & enter your token",
    description:
      "Download the installer, run it, and paste the API token from your trial email. Takes under two minutes.",
    icon: Download,
  },
  {
    step: "02",
    title: "Configure a watch folder",
    description:
      "Point Automator to the folder where you receive PDF invoices or bank statements.",
    icon: FolderOpen,
  },
  {
    step: "03",
    title: "XML files appear automatically",
    description:
      "Drop a PDF in the folder and find the converted XML ready to import into your accounting system — instantly.",
    icon: Upload,
  },
];

const pricingTiers = [
  {
    name: "Trial",
    price: "Free",
    period: "14 days",
    description: "Full-featured trial, no credit card required.",
    features: ["Unlimited conversions", "All file types", "Email support"],
    cta: "Start Free Trial",
    href: "/trial",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "Coming soon",
    period: "",
    description: "For accounting firms and individual businesses.",
    features: [
      "Unlimited conversions",
      "Priority support",
      "Multi-company",
      "Auto-updates",
    ],
    cta: "Get Notified",
    href: "/trial",
    highlighted: true,
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 pt-20 pb-24 sm:pt-28 sm:pb-32">
        {/* Background glow */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-primary-600/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 text-xs">
            <Zap className="h-3 w-3 mr-1" />
            Serbian Accounting Automation
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
            Convert PDF invoices to XML
            <br />
            <span className="text-primary-400">automatically</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-400 mb-10 leading-relaxed">
            Automator is a Windows desktop app that watches your folder and converts PDF
            invoices and bank statements to MEF/SEF XML — ready for Pantheon, Minimax, and
            other Serbian ERP systems.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/download">
              <Button size="xl">
                <Download className="h-5 w-5" />
                Download for Windows
              </Button>
            </Link>
            <Link href="/trial">
              <Button size="xl" variant="outline">
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            Windows 10+ &bull; .NET 8 &bull; 14-day free trial, no card required
          </p>

          {/* App screenshot mock */}
          <div className="mt-16 mx-auto max-w-4xl">
            <div className="rounded-2xl border border-slate-700/50 bg-slate-900 shadow-2xl shadow-black/50 overflow-hidden">
              {/* Fake window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-500/70" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
                  <span className="h-3 w-3 rounded-full bg-green-500/70" />
                </div>
                <div className="flex-1 text-center">
                  <span className="text-xs text-slate-400 font-medium">Automator v1.0</span>
                </div>
              </div>
              {/* App UI mockup */}
              <div className="p-6 grid grid-cols-3 gap-4 text-left">
                <div className="col-span-1 space-y-2">
                  {["Dashboard", "Watch Folders", "Conversions", "Settings"].map((item, i) => (
                    <div
                      key={item}
                      className={`px-3 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                        i === 2
                          ? "bg-primary-600/20 text-primary-400"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="col-span-2 space-y-3">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-slate-200">Recent conversions</span>
                    <Badge variant="success">All processed</Badge>
                  </div>
                  {[
                    { file: "Faktura-2024-001.pdf", status: "XML ready", time: "2s ago" },
                    { file: "IzvodBanka-Dec.pdf", status: "XML ready", time: "1m ago" },
                    { file: "Faktura-2024-002.pdf", status: "XML ready", time: "5m ago" },
                    { file: "Racun-Telecom.pdf", status: "XML ready", time: "12m ago" },
                  ].map((row) => (
                    <div
                      key={row.file}
                      className="flex items-center justify-between rounded-lg bg-slate-800/60 px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-slate-400 shrink-0" />
                        <span className="text-xs text-slate-300 font-mono">{row.file}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500">{row.time}</span>
                        <span className="text-xs text-emerald-400 font-medium">{row.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-slate-900" id="features">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Features</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything you need for XML automation
            </h2>
            <p className="max-w-xl mx-auto text-slate-400">
              Built specifically for Serbian accounting requirements — MEF, SEF, and custom XML
              formats supported out of the box.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-700/50 bg-slate-800/40 p-6 hover:border-slate-600 hover:bg-slate-800/70 transition-all"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600/15 border border-primary-600/20">
                  <feature.icon className="h-5 w-5 text-primary-400" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-slate-950" id="how-it-works">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">How it works</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Up and running in minutes
            </h2>
            <p className="max-w-xl mx-auto text-slate-400">
              No complex configuration. Three steps from download to automated XML output.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-px bg-gradient-to-r from-primary-600/0 via-primary-600/50 to-primary-600/0 pointer-events-none" />

            {steps.map((step) => (
              <div key={step.step} className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-600/15 border border-primary-600/30">
                    <step.icon className="h-7 w-7 text-primary-400" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-white text-xs font-bold">
                    {step.step.replace("0", "")}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed max-w-xs">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="py-24 bg-slate-900" id="pricing">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Pricing</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Start free, upgrade when ready
            </h2>
            <p className="max-w-xl mx-auto text-slate-400">
              Full-featured 14-day trial. No credit card required.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border p-8 flex flex-col ${
                  tier.highlighted
                    ? "border-primary-600/50 bg-primary-600/10 ring-1 ring-primary-600/30"
                    : "border-slate-700/50 bg-slate-800/40"
                }`}
              >
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-slate-300">{tier.name}</span>
                    {tier.highlighted && <Badge>Popular</Badge>}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-white">{tier.price}</span>
                    {tier.period && (
                      <span className="text-slate-400 text-sm">/ {tier.period}</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-400 mt-1">{tier.description}</p>
                </div>

                <ul className="space-y-2 mb-8 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href={tier.href}>
                  <Button
                    className="w-full"
                    variant={tier.highlighted ? "default" : "outline"}
                    size="lg"
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="py-20 bg-slate-950">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600 mb-6 shadow-xl shadow-primary-600/30">
            <Settings className="h-7 w-7 text-white" strokeWidth={2} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to automate your accounting workflow?
          </h2>
          <p className="text-slate-400 mb-8 text-lg">
            Join accounting firms already saving hours every week with Automator.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/trial">
              <Button size="xl">
                Start Free Trial
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/download">
              <Button size="xl" variant="outline">
                <Download className="h-5 w-5" />
                Download Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
