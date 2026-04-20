"use client";

import { useState } from "react";
import { CheckCircle, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FormState {
  name: string;
  email: string;
  company: string;
}

export function TrialForm() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", company: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/register-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "An unexpected error occurred.");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-8">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600/15 border border-emerald-600/30 mb-6">
          <CheckCircle className="h-8 w-8 text-emerald-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Check your email!</h3>
        <p className="text-slate-400 max-w-sm mx-auto">
          We&apos;ve sent your API token and setup instructions to{" "}
          <span className="text-white font-medium">{form.email}</span>. Your 14-day trial
          starts now.
        </p>
        <div className="mt-6 rounded-lg border border-slate-700 bg-slate-800/60 px-4 py-3 inline-block">
          <p className="text-xs text-slate-400">
            Next step: <a href="/download" className="text-primary-400 hover:underline">Download Automator</a> and enter your token.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="name">Full name</Label>
        <Input
          id="name"
          name="name"
          type="text"
          placeholder="Marko Petrović"
          value={form.name}
          onChange={handleChange}
          required
          minLength={2}
          disabled={status === "loading"}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">Work email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="marko@firma.rs"
          value={form.email}
          onChange={handleChange}
          required
          disabled={status === "loading"}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="company">Company name</Label>
        <Input
          id="company"
          name="company"
          type="text"
          placeholder="Firma d.o.o."
          value={form.company}
          onChange={handleChange}
          required
          minLength={2}
          disabled={status === "loading"}
        />
      </div>

      {status === "error" && (
        <div className="rounded-lg border border-red-600/30 bg-red-600/10 px-4 py-3 text-sm text-red-400">
          {errorMsg}
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Starting your trial…
          </>
        ) : (
          <>
            Start Free Trial
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>

      <p className="text-xs text-slate-500 text-center">
        By signing up you agree to our Terms of Service. No credit card required.
      </p>
    </form>
  );
}
