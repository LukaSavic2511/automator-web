import type { Metadata } from "next";
import Link from "next/link";
import {
  Download,
  KeyRound,
  FolderOpen,
  CheckCircle,
  ArrowRight,
  Terminal,
  AlertCircle,
  Lightbulb,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Quick Start",
  description: "Get Automator installed and processing PDFs in under 5 minutes.",
};

export default function DocsPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <Badge variant="secondary" className="mb-4">Quick start</Badge>
          <h1 className="text-4xl font-extrabold text-white mb-4">
            Get started with Automator
          </h1>
          <p className="text-lg text-slate-400">
            From download to your first converted XML in under 5 minutes.
          </p>
        </div>

        {/* Prerequisites */}
        <div className="rounded-xl border border-amber-600/30 bg-amber-600/10 p-5 mb-10 flex gap-3">
          <AlertCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-300 mb-1">Before you begin</p>
            <p className="text-sm text-slate-300">
              You need an API token. If you don&apos;t have one,{" "}
              <Link href="/trial" className="text-primary-400 hover:underline font-medium">
                start a free 14-day trial
              </Link>{" "}
              — your token will arrive by email in seconds.
            </p>
          </div>
        </div>

        {/* Step 1 */}
        <Step number={1} icon={Download} title="Install Automator">
          <p className="text-slate-400 mb-4">
            Download the latest installer from the{" "}
            <Link href="/download" className="text-primary-400 hover:underline">
              Download page
            </Link>
            . Run the <code className="code">Automator-Setup-1.0.0.exe</code> file.
          </p>
          <div className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm space-y-1">
            <p className="text-slate-400">The installer will:</p>
            <ul className="space-y-1 mt-2">
              {[
                "Install Automator to C:\\Program Files\\Automator",
                "Install .NET 8 Desktop Runtime if not already present",
                "Add Automator to Windows startup (can be disabled in Settings)",
                "Create a shortcut on your Desktop",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-slate-300">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span className="text-xs">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Step>

        <StepDivider />

        {/* Step 2 */}
        <Step number={2} icon={KeyRound} title="Enter your API token">
          <p className="text-slate-400 mb-4">
            On first launch, Automator will prompt you for your API token. Copy it from the
            welcome email and paste it in.
          </p>

          <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-xs text-slate-300 mb-4 space-y-1">
            <div className="flex items-center gap-2 text-slate-500 mb-2">
              <Terminal className="h-3.5 w-3.5" />
              <span>Automator — First run dialog</span>
            </div>
            <p className="text-slate-400">API Token</p>
            <p className="rounded bg-slate-800 border border-slate-700 px-3 py-2 text-primary-300 tracking-widest">
              xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
            </p>
            <p className="text-slate-500 text-xs pt-1">
              You can update this later in Settings → License.
            </p>
          </div>

          <div className="rounded-lg border border-primary-600/30 bg-primary-600/10 p-4 flex gap-3">
            <Lightbulb className="h-4 w-4 text-primary-400 mt-0.5 shrink-0" />
            <p className="text-sm text-slate-300">
              Automator validates your token against our servers on startup. Make sure you
              have an internet connection during first launch.
            </p>
          </div>
        </Step>

        <StepDivider />

        {/* Step 3 */}
        <Step number={3} icon={FolderOpen} title="Configure a watch folder">
          <p className="text-slate-400 mb-4">
            A watch folder is where you place PDF files. Automator monitors it and
            automatically converts any PDF that appears.
          </p>

          <ol className="space-y-3 mb-6">
            {[
              { label: "Open Settings", desc: 'Click the gear icon in the top-right or press Ctrl+,' },
              { label: "Go to Watch Folders", desc: "Select the Watch Folders tab in Settings." },
              { label: "Add a folder", desc: 'Click "+ Add folder" and browse to your target directory (e.g. C:\\Fakture\\Inbox).' },
              { label: "Set output folder", desc: "Choose where to save the converted XML files (e.g. C:\\Fakture\\XML)." },
              { label: "Save", desc: "Click Save. Automator starts watching immediately." },
            ].map((step, i) => (
              <li key={step.label} className="flex gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-700 text-xs text-slate-300 font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <span className="text-sm font-medium text-white">{step.label}: </span>
                  <span className="text-sm text-slate-400">{step.desc}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-xs text-slate-300">
            <div className="flex items-center gap-2 text-slate-500 mb-3">
              <FolderOpen className="h-3.5 w-3.5" />
              <span>Example folder layout</span>
            </div>
            <pre className="text-slate-300 leading-relaxed">{`C:\\Fakture\\
  ├── Inbox\\          ← Watch folder (drop PDFs here)
  │     Faktura-001.pdf
  │     IzvodBanka.pdf
  └── XML\\            ← Output folder (XMLs appear here)
        Faktura-001.xml
        IzvodBanka.xml`}</pre>
          </div>
        </Step>

        <StepDivider />

        {/* Step 4 */}
        <Step number={4} icon={CheckCircle} title="Test your first conversion">
          <p className="text-slate-400 mb-4">
            Drop any PDF invoice or bank statement into your watch folder. Within seconds,
            the converted XML file will appear in your output folder.
          </p>

          <div className="rounded-xl border border-emerald-600/30 bg-emerald-600/10 p-5">
            <p className="text-sm font-semibold text-emerald-300 mb-1">
              Conversion complete!
            </p>
            <p className="text-sm text-slate-300">
              The XML file is ready to import into your accounting system (Pantheon,
              Minimax, or any system that accepts MEF/SEF XML). Check the Automator
              dashboard for conversion status and logs.
            </p>
          </div>
        </Step>

        {/* Troubleshooting */}
        <section className="mt-16 border-t border-slate-800 pt-12">
          <h2 className="text-xl font-bold text-white mb-6">Troubleshooting</h2>
          <div className="space-y-4">
            {[
              {
                q: "Token validation fails",
                a: "Check your internet connection. Ensure you copied the full token from the email — it should be 36 characters in UUID format.",
              },
              {
                q: "PDF is not being converted",
                a: "Confirm the watch folder path is correct and the folder exists. Check that Automator is running (look for the tray icon). Some protected or scanned PDFs may require the OCR add-on (coming soon).",
              },
              {
                q: "XML import fails in my ERP",
                a: "Check the Settings → Output Format option. Make sure you selected the format matching your ERP (MEF for most systems, SEF for e-invoicing portals).",
              },
              {
                q: "Automator doesn't start with Windows",
                a: "Open Settings → General and enable 'Start with Windows'. You can also add it manually to the Windows Startup folder.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group rounded-lg border border-slate-700/50 bg-slate-800/40 overflow-hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-sm font-medium text-white select-none hover:bg-slate-800 transition-colors">
                  {item.q}
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-open:rotate-90" />
                </summary>
                <div className="px-5 pb-4 text-sm text-slate-400">{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-400 mb-4">Ready to get started?</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/download">
              <Button size="lg">
                <Download className="h-4 w-4" />
                Download Automator
              </Button>
            </Link>
            <Link href="/trial">
              <Button size="lg" variant="outline">
                Get free trial token
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step({
  number,
  icon: Icon,
  title,
  children,
}: {
  number: number;
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600/15 border border-primary-600/30 shrink-0">
          <Icon className="h-5 w-5 text-primary-400" />
        </div>
      </div>
      <div className="flex-1 pb-2">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest">
            Step {number}
          </span>
        </div>
        <h2 className="text-xl font-bold text-white mb-3">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function StepDivider() {
  return (
    <div className="flex gap-5 py-6">
      <div className="flex flex-col items-center w-10">
        <div className="flex-1 w-px bg-slate-700/50" />
      </div>
      <div className="flex-1" />
    </div>
  );
}
