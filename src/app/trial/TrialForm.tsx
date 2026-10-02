"use client";

import { useState } from "react";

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
      if (!res.ok) throw new Error(data.error || "Greška. Pokušajte ponovo.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Neočekivana greška.");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-6">
        <div className="mx-auto mb-5 h-14 w-14 rounded-full bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
            <path d="M4 12.5 10 18 20 7"/>
          </svg>
        </div>
        <h3 className="text-[20px] font-semibold text-white mb-2">Primili smo vašu prijavu!</h3>
        <p className="text-fog-500 text-[14px] max-w-xs mx-auto leading-relaxed">
          Vašu prijavu za{" "}
          <span className="text-white font-medium">{form.email}</span> smo zabeležili. Javićemo vam se sa pristupnim podacima u najkraćem roku.
        </p>
        <div className="mt-5 card px-4 py-3 inline-block">
          <p className="text-[12px] text-fog-500">
            U međuvremenu možete{" "}
            <a href="/download" className="text-brand-400 hover:underline">preuzeti Automator</a>{" "}
            — token unesite čim vam stigne.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label className="eyebrow" style={{ fontSize: "10px" }} htmlFor="name">Ime i prezime</label>
        <input
          id="name" name="name" type="text"
          placeholder="Marko Petrović"
          value={form.name} onChange={handleChange}
          required minLength={2} disabled={status === "loading"}
          className="field-input"
        />
      </div>

      <div className="space-y-1.5">
        <label className="eyebrow" style={{ fontSize: "10px" }} htmlFor="email">Poslovni email</label>
        <input
          id="email" name="email" type="email"
          placeholder="marko@firma.rs"
          value={form.email} onChange={handleChange}
          required disabled={status === "loading"}
          className="field-input"
        />
      </div>

      <div className="space-y-1.5">
        <label className="eyebrow" style={{ fontSize: "10px" }} htmlFor="company">Naziv kompanije</label>
        <input
          id="company" name="company" type="text"
          placeholder="Firma d.o.o."
          value={form.company} onChange={handleChange}
          required minLength={2} disabled={status === "loading"}
          className="field-input"
        />
      </div>

      {status === "error" && (
        <div className="rounded-lg border border-red-500/25 bg-red-500/[0.08] px-4 py-3 text-[13px] text-red-400">
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-primary w-full justify-center mt-2"
      >
        {status === "loading" ? (
          <>
            <svg viewBox="0 0 24 24" width="15" height="15" className="animate-spin" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="9" strokeDasharray="18 60"/>
            </svg>
            Kreiram nalog…
          </>
        ) : (
          <>
            Kreirajte nalog
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14m-6-6 6 6-6 6"/>
            </svg>
          </>
        )}
      </button>

      <p className="text-[12px] text-fog-700 text-center">
        Prihvatate Uslove korišćenja. Bez kreditne kartice.
      </p>
    </form>
  );
}
