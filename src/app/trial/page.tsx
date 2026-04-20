import type { Metadata } from "next";
import { CheckCircle, Clock, Shield, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TrialForm } from "./TrialForm";

export const metadata: Metadata = {
  title: "Start Free Trial",
  description:
    "Start a 14-day free trial of Automator. No credit card required. Get your API token instantly.",
};

const benefits = [
  {
    icon: Zap,
    title: "Full-featured access",
    description: "All features unlocked for 14 days.",
  },
  {
    icon: Clock,
    title: "14-day trial",
    description: "No auto-charge. Trial simply expires.",
  },
  {
    icon: Shield,
    title: "No credit card",
    description: "Enter payment details only if you upgrade.",
  },
  {
    icon: CheckCircle,
    title: "Token by email",
    description: "Your API token arrives in seconds.",
  },
];

export default function TrialPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: copy */}
          <div>
            <Badge variant="secondary" className="mb-4">
              14-day free trial
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
              Try Automator free
              <br />
              for 14 days
            </h1>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Create an account and get your API token instantly by email. Install Automator,
              enter the token, and you&apos;re converting PDFs to XML within minutes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((b) => (
                <div key={b.title} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600/15 border border-primary-600/20 shrink-0">
                    <b.icon className="h-4 w-4 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{b.title}</p>
                    <p className="text-xs text-slate-400">{b.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-slate-700/50 bg-slate-800/40 p-5">
              <p className="text-sm font-semibold text-white mb-1">After your trial</p>
              <p className="text-sm text-slate-400">
                Your trial expires without any charge. Upgrade to a paid plan to keep your
                token active and continue converting documents.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-8">
            <h2 className="text-xl font-bold text-white mb-1">Create your account</h2>
            <p className="text-sm text-slate-400 mb-6">
              Takes 30 seconds. Your token will be emailed immediately.
            </p>
            <TrialForm />
          </div>
        </div>
      </div>
    </div>
  );
}
