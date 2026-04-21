import Link from "next/link";
import { AppMock } from "@/components/AppMock";
import { FaqSection } from "@/components/FaqSection";
import { RevealInit } from "@/components/RevealInit";

/* ===== INLINE ICONS ===== */
function Ic({ d, size = 18, stroke = 1.6, children, className = "" }: {
  d?: string; size?: number; stroke?: number; children?: React.ReactNode; className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
         strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className}>
      {d ? <path d={d} /> : children}
    </svg>
  );
}

const IcFolder = (p: { size?: number; className?: string }) =>
  <Ic {...p}><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.2a2 2 0 0 1 1.4.6l1.3 1.4H18.5A2.5 2.5 0 0 1 21 9.5v8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-10Z"/></Ic>;
const IcDoc = (p: { size?: number; className?: string }) =>
  <Ic {...p}><path d="M7 3h7l5 5v11.5A1.5 1.5 0 0 1 17.5 21h-10A1.5 1.5 0 0 1 6 19.5v-15A1.5 1.5 0 0 1 7.5 3Z"/><path d="M14 3v5h5"/></Ic>;
const IcDown = (p: { size?: number; className?: string }) =>
  <Ic {...p} d="M12 4v12m0 0 4-4m-4 4-4-4M4 19h16" />;
const IcArrow = (p: { size?: number; className?: string }) =>
  <Ic {...p} d="M5 12h14m-6-6 6 6-6 6" />;
const IcShield = (p: { size?: number; className?: string }) =>
  <Ic {...p}><path d="M12 3 4.5 6v6c0 5 3.5 8 7.5 9 4-1 7.5-4 7.5-9V6L12 3Z"/><path d="m9.5 12.2 1.8 1.8 3.2-3.6"/></Ic>;
const IcBank = (p: { size?: number; className?: string }) =>
  <Ic {...p}><path d="M3 10 12 4l9 6"/><path d="M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18"/></Ic>;
const IcBolt = (p: { size?: number; className?: string }) =>
  <Ic {...p} d="m13 3-8 11h6l-1 7 8-11h-6l1-7Z" />;
const IcKey = (p: { size?: number; className?: string }) =>
  <Ic {...p}><circle cx="8" cy="14" r="4"/><path d="m11 12 9-9m-3 3 2 2m-5 0 2 2"/></Ic>;
const IcTray = (p: { size?: number; className?: string }) =>
  <Ic {...p}><rect x="3" y="4" width="18" height="12" rx="1.8"/><path d="M3 12h5l1.5 2h5l1.5-2h5M8 20h8"/></Ic>;
const IcCpu = (p: { size?: number; className?: string }) =>
  <Ic {...p}><rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9" y="9" width="6" height="6" rx="0.5"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/></Ic>;
const IcMail = (p: { size?: number; className?: string }) =>
  <Ic {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></Ic>;
const IcTerm = (p: { size?: number; className?: string }) =>
  <Ic {...p}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m5 0h5"/></Ic>;
const IcCheck = (p: { size?: number; stroke?: number; className?: string }) =>
  <Ic {...p} d="M4 12.5 10 18 20 7" />;
const IcWin = (p: { size?: number; className?: string }) =>
  <Ic {...p}><path d="M3 5.5 10.5 4v7.5H3zM10.5 4 21 3v8.5H10.5zM3 12.5h7.5V20L3 18.5zM10.5 12.5H21V21l-10.5-1.5z"/></Ic>;

/* ===== CALLOUT ===== */
function CallOut({ className = "", title, body, right }: { className?: string; title: string; body: string; right?: boolean }) {
  return (
    <div className={`${className} w-[220px] pointer-events-none`}>
      <div className="card p-3">
        <div className="eyebrow mb-1" style={{ color: "#4C7DFF" }}>{title}</div>
        <div className="text-[12.5px] text-fog-300 leading-snug">{body}</div>
      </div>
      <svg className={`mt-1 ${right ? "ml-auto" : ""}`} width="80" height="22" viewBox="0 0 80 22" fill="none">
        <path
          d={right ? "M78 2 Q 40 2, 2 20" : "M2 2 Q 40 2, 78 20"}
          stroke="#4C7DFF" strokeOpacity=".55" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="2 3"
        />
        <circle cx={right ? 2 : 78} cy="20" r="2" fill="#4C7DFF" />
      </svg>
    </div>
  );
}

/* ===== HERO ===== */
function Hero() {
  return (
    <section className="relative pt-20 pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-grid mask-radial pointer-events-none" />
      <div className="hero-glow" />

      <div className="relative max-w-[1240px] mx-auto px-6">
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 eyebrow px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.02]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400 pulse-dot" />
            Automatizacija za srpsko računovodstvo
          </div>
        </div>

        <h1 className="display display-xl text-center mt-7 text-white" style={{ textWrap: "balance" } as React.CSSProperties}>
          Zaboravite na<br />
          <span className="relative">
            ručni unos faktura
            <svg className="absolute -bottom-2 left-0 w-full" height="14" viewBox="0 0 300 14" preserveAspectRatio="none">
              <path d="M2 8 Q 80 2, 150 6 T 298 7" stroke="url(#u)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <defs>
                <linearGradient id="u" x1="0" x2="1">
                  <stop offset="0" stopColor="#2563EB" stopOpacity="0" />
                  <stop offset=".5" stopColor="#4C7DFF" />
                  <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-center mt-8 text-[17px] leading-relaxed text-fog-500">
          Automator čita vaše PDF fakture i bankovske izvode i konvertuje ih u XML —
          automatski, dok vi radite nešto drugo. Radi u pozadini, vi samo bacite fajl u fasciklu.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
          <Link href="/download" className="btn btn-primary">
            <IcDown size={16} />
            Preuzmite besplatno
          </Link>
          <Link href="/trial" className="btn btn-ghost">
            Pokrenite 14-dnevni trial
            <IcArrow size={15} />
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 mt-5 text-[12.5px] text-fog-600">
          <span className="inline-flex items-center gap-1.5"><IcWin size={13} /> Windows 10 / 11</span>
          <span className="h-1 w-1 rounded-full bg-white/15" />
          <span>Trial 14 dana · bez kartice</span>
          <span className="h-1 w-1 rounded-full bg-white/15" />
          <span className="inline-flex items-center gap-1.5"><IcShield size={13} /> eFaktura kompatibilno</span>
        </div>

        {/* App mockup */}
        <div className="mt-20 max-w-[1080px] mx-auto float relative">
          <div className="absolute inset-x-12 -inset-y-8 bg-brand-500/10 blur-3xl rounded-[40px] pointer-events-none" />
          <div className="relative">
            <AppMock />
          </div>
          <CallOut
            className="hidden lg:flex absolute -left-14 top-[34%]"
            title="Watcher"
            body="Prepoznaje nove PDF-ove u fascikli i pokreće obradu automatski."
          />
          <CallOut
            className="hidden lg:flex absolute -right-16 top-[66%]"
            title="UBL 2.1 XML"
            body="Izlaz je spreman za eFaktura portal i vaš ERP."
            right
          />
        </div>
      </div>
    </section>
  );
}

/* ===== TRUST BAR ===== */
function TrustBar() {
  const items = [
    { label: "eFaktura standard RS", icon: <IcShield size={15} /> },
    { label: "UBL 2.1", icon: <IcDoc size={15} /> },
    { label: "Raiffeisen izvodi", icon: <IcBank size={15} /> },
    { label: "Erste izvodi", icon: <IcBank size={15} /> },
    { label: "Windows 10 / 11", icon: <IcWin size={15} /> },
    { label: "API token", icon: <IcKey size={15} /> },
  ];
  return (
    <section className="py-10 border-y border-white/5 bg-ink-0 relative">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center eyebrow mb-6">Kompatibilnost i podrška</div>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-fog-500">
          {items.map((it, i) => (
            <div key={i} className="flex items-center gap-2 text-[13.5px]">
              <span className="text-fog-700">{it.icon}</span>
              {it.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== HOW IT WORKS ===== */
function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Instalirajte i unesite API token",
      body: "Preuzmite instalaciju, pokrenite je i unesite token iz trial emaila. Traje manje od dva minuta.",
      mono: "setx AUTOMATOR_TOKEN  auto_xxx1k",
      icon: <IcKey size={20} />,
    },
    {
      n: "02",
      title: "Podesite fasciklu koju Automator prati",
      body: "Izaberite fasciklu gde stižu vaši PDF-ovi — fakture, bankovski izvodi, ugovori.",
      mono: "C:\\Računovodstvo\\Dolazno",
      icon: <IcFolder size={20} />,
    },
    {
      n: "03",
      title: "Bacite PDF — XML izlaz je spreman za sekunde",
      body: "Automator čita PDF, izdvaja podatke i piše UBL 2.1 XML pored originalnog fajla.",
      mono: "Faktura-2026-0412.xml",
      icon: <IcBolt size={20} />,
    },
  ];

  return (
    <section className="py-24 relative" id="kako-radi">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="reveal text-center mb-16">
          <div className="eyebrow mb-3">Kako radi</div>
          <h2 className="display display-l text-white">Tri koraka do automatizacije</h2>
          <p className="mt-5 text-fog-500 max-w-lg mx-auto text-[15.5px]">
            Bez skriptovanja, bez integracija, bez servera. Podesite jednom i zaboravite.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
          {steps.map((s, i) => (
            <div
              key={i}
              className="reveal bg-ink-50 p-8 relative min-h-[300px] flex flex-col"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between mb-7">
                <div className="h-11 w-11 rounded-xl bg-brand-500/[0.12] border border-brand-500/20 flex items-center justify-center text-brand-400">
                  {s.icon}
                </div>
                <div className="display font-mono text-fog-700" style={{ fontSize: "44px", letterSpacing: "-0.04em" }}>
                  {s.n}
                </div>
              </div>
              <h3 className="text-white font-semibold text-[17px] leading-tight mb-2 tracking-tight">{s.title}</h3>
              <p className="text-fog-500 text-[14px] leading-relaxed flex-1">{s.body}</p>
              <div className="mt-6 font-mono text-[11.5px] text-fog-300 bg-ink-100 border border-white/5 rounded-md px-3 py-2 overflow-hidden">
                <span className="text-fog-700 select-none">$ </span>
                {s.mono}
                <span className="caret text-brand-400">▎</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== FLOW DIAGRAM ===== */
function FlowNode({ icon, label, caption, highlight }: { icon: React.ReactNode; label: string; caption: string; highlight?: boolean }) {
  return (
    <div className={`reveal card p-5 text-center ${highlight ? "border-brand-500/30 bg-brand-500/[0.05]" : ""}`}>
      <div className={`mx-auto mb-3 h-12 w-12 rounded-xl flex items-center justify-center ${highlight ? "bg-brand-500/15 text-brand-400" : "bg-white/[0.03] text-fog-300"}`}>
        {icon}
      </div>
      <div className="text-white font-medium text-[15px] tracking-tight">{label}</div>
      <div className="mt-1 font-mono text-[11.5px] text-fog-600">{caption}</div>
    </div>
  );
}

function FlowArrow() {
  return (
    <div className="reveal hidden md:flex justify-center text-fog-700">
      <svg width="40" height="10" viewBox="0 0 40 10" fill="none">
        <path d="M0 5h34m-5-4 5 4-5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function MiniStat({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="reveal card p-5 flex items-baseline justify-between">
      <span className="text-fog-500 text-[13.5px]">{label}</span>
      <span className={`${mono ? "font-mono" : ""} text-white text-[22px] font-semibold tracking-tight`}>{value}</span>
    </div>
  );
}

function FlowDiagram() {
  return (
    <section className="py-24 border-y border-white/5 bg-ink-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine mask-radial pointer-events-none" />
      <div className="max-w-[1240px] mx-auto px-6 relative">
        <div className="reveal text-center mb-12">
          <div className="eyebrow mb-3">Put fajla</div>
          <h2 className="display display-m text-white max-w-2xl mx-auto">
            Od PDF-a u vašem inboxu — do uvoza u ERP
          </h2>
        </div>

        <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 items-center">
          <FlowNode icon={<IcMail size={22} />} label="PDF u inboxu" caption="Faktura-2026-0412.pdf" />
          <FlowArrow />
          <FlowNode icon={<IcCpu size={22} />} label="Automator" caption="čita → validira → piše XML" highlight />
          <FlowArrow />
          <FlowNode icon={<IcTerm size={22} />} label="ERP sistem" caption="UBL 2.1 · spremno za uvoz" />
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-10">
          <MiniStat label="Prosečno vreme po fakturi" value="1.4s" mono />
          <MiniStat label="Polja izdvojena automatski" value="24" />
          <MiniStat label="Validacije po fajlu" value="11" />
        </div>
      </div>
    </section>
  );
}

/* ===== FEATURES ===== */
function Features() {
  const feats = [
    { icon: <IcDoc size={18} />, title: "PDF fakture → UBL 2.1 XML", body: "Pun opseg polja iz srpske e-fakture: prodavac, kupac, stavke, PDV stope, rokovi, pozivi na broj." },
    { icon: <IcBank size={18} />, title: "PDF bankovski izvodi → XML", body: "Svaka stavka izvoda pretvara se u strukturirani zapis za knjiženje u vaš računovodstveni sistem." },
    { icon: <IcShield size={18} />, title: "Raiffeisen & Erste podrška", body: "Unapred naučeno na formatima Raiffeisen i Erste banke. Dodajemo nove banke na zahtev." },
    { icon: <IcFolder size={18} />, title: "Automatski folder watcher", body: "Nadgleda više fascikli istovremeno. Detektuje nove fajlove bez ručnog pokretanja." },
    { icon: <IcTray size={18} />, title: "Radi u pozadini (system tray)", body: "Minimalno trošenje resursa. Ikona u tray-u pokazuje status — zeleno znači da obrađuje." },
    { icon: <IcKey size={18} />, title: "Siguran API token", body: "Jedinstveni token po nalogu, opoziv u jednom kliku. Šifrovan transport, nikakvi podaci se ne čuvaju." },
  ];

  return (
    <section className="py-24" id="karakteristike">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="reveal mb-14 grid md:grid-cols-[auto_1fr] gap-8 items-end">
          <div>
            <div className="eyebrow mb-3">Funkcionalnosti</div>
            <h2 className="display display-l text-white max-w-2xl">
              Sve što vam treba za<br />konverziju u XML
            </h2>
          </div>
          <p className="text-fog-500 text-[15px] max-w-md md:justify-self-end md:text-right leading-relaxed">
            Dizajnirano za dnevni rad računovođa — ne za konsultante i integracije.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
          {feats.map((f, i) => (
            <div
              key={i}
              className="reveal card-hover p-7 min-h-[200px]"
              style={{ transitionDelay: `${(i % 3) * 60}ms`, borderRadius: 0, borderColor: "transparent", background: "transparent" }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-9 w-9 rounded-lg bg-white/[0.035] border border-white/[0.08] flex items-center justify-center text-brand-400">
                  {f.icon}
                </div>
                <div className="font-mono text-[11px] text-fog-700">0{i + 1}</div>
              </div>
              <h3 className="text-white text-[16px] font-semibold tracking-tight mb-2">{f.title}</h3>
              <p className="text-fog-500 text-[13.5px] leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== XML PREVIEW ===== */
function XmlPreview() {
  return (
    <section className="py-24 border-t border-white/5">
      <div className="max-w-[1240px] mx-auto px-6 grid lg:grid-cols-[1fr_1.2fr] gap-14 items-center">
        <div className="reveal">
          <div className="eyebrow mb-3">Izlaz</div>
          <h2 className="display display-m text-white mb-5 tracking-tight">
            Valjan UBL 2.1 XML —<br />bez ručnih ispravki
          </h2>
          <p className="text-fog-500 text-[15px] leading-relaxed mb-7">
            Svaki XML prolazi kroz šemu srpske eFakture pre nego što se zapiše na disk.
            Ako podatak nedostaje ili je neispravan, Automator ga označi i ostavlja fajl u{" "}
            <span className="font-mono text-fog-300">/proveri</span> fascikli.
          </p>
          <ul className="space-y-3 text-[14px]">
            {[
              "24 polja izdvojena iz PDF-a po fakturi",
              "Validacija po zvaničnoj XSD šemi",
              "UTF-8, srpska latinica i ćirilica",
              "Dodatak: JSON izvoz na zahtev",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-3 text-fog-300">
                <span className="mt-0.5 h-5 w-5 rounded-md bg-brand-500/15 text-brand-400 flex items-center justify-center shrink-0">
                  <IcCheck size={12} stroke={2.4} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal card overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="ml-2 font-mono text-[11px] text-fog-600">Faktura-2026-0412.xml</span>
            <span className="ml-auto font-mono text-[10px] text-emerald-300/80 bg-emerald-500/10 border border-emerald-400/20 px-1.5 py-0.5 rounded">
              VALID
            </span>
          </div>
          <pre className="text-[12.5px] leading-relaxed p-5 overflow-x-auto font-mono no-scrollbar">
            <code>
              <span className="text-fog-700">{`<?xml version="1.0" encoding="UTF-8"?>`}</span>{"\n"}
              <span className="text-brand-400">{`<Invoice`}</span>{" "}
              <span className="text-amber-300/80">xmlns</span>=
              <span className="text-emerald-300/80">{`"urn:oasis:...UBL:2.1"`}</span>
              <span className="text-brand-400">{`>`}</span>{"\n"}
              {"  "}<span className="text-brand-400">{`<cbc:ID>`}</span>
              <span className="text-white">2026-0412</span>
              <span className="text-brand-400">{`</cbc:ID>`}</span>{"\n"}
              {"  "}<span className="text-brand-400">{`<cbc:IssueDate>`}</span>
              <span className="text-white">2026-04-18</span>
              <span className="text-brand-400">{`</cbc:IssueDate>`}</span>{"\n"}
              {"  "}<span className="text-brand-400">{`<cac:AccountingSupplierParty>`}</span>{"\n"}
              {"    "}<span className="text-brand-400">{`<cbc:Name>`}</span>
              <span className="text-white">MT-Komerc d.o.o.</span>
              <span className="text-brand-400">{`</cbc:Name>`}</span>{"\n"}
              {"    "}<span className="text-brand-400">{`<cbc:CompanyID>`}</span>
              <span className="text-white">107412890</span>
              <span className="text-brand-400">{`</cbc:CompanyID>`}</span>{"\n"}
              {"  "}<span className="text-brand-400">{`</cac:AccountingSupplierParty>`}</span>{"\n"}
              {"  "}<span className="text-brand-400">{`<cac:InvoiceLine>`}</span>{"\n"}
              {"    "}<span className="text-brand-400">{`<cbc:LineExtensionAmount`}</span>{" "}
              <span className="text-amber-300/80">currencyID</span>=
              <span className="text-emerald-300/80">{`"RSD"`}</span>
              <span className="text-brand-400">{`>`}</span>
              <span className="text-white">284500.00</span>
              <span className="text-brand-400">{`</…>`}</span>{"\n"}
              {"  "}<span className="text-brand-400">{`</cac:InvoiceLine>`}</span>{"\n"}
              <span className="text-brand-400">{`</Invoice>`}</span>
              <span className="caret text-brand-400">▎</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}

/* ===== TRIAL CTA ===== */
function TrialCTA() {
  return (
    <section className="py-24 relative" id="trial">
      <div className="absolute inset-0 bg-grid mask-radial opacity-60 pointer-events-none" />
      <div className="max-w-[720px] mx-auto px-6 relative">
        <div className="reveal text-center mb-10">
          <div className="eyebrow mb-3">Probajte bez obaveze</div>
          <h2 className="display display-l text-white">14-dnevni trial — besplatno</h2>
          <p className="mt-5 text-fog-500 text-[15px] max-w-md mx-auto">
            Pun pristup, bez kartice. API token stiže na email za par minuta.
          </p>
        </div>

        <div className="reveal card p-8 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-brand-500/[0.12] blur-3xl pointer-events-none" />
          <div className="flex items-baseline justify-between mb-6 relative">
            <div>
              <div className="text-white text-[20px] font-semibold tracking-tight">Trial plan</div>
              <div className="text-fog-600 text-[13px] mt-0.5">Puna funkcionalnost, 14 dana</div>
            </div>
            <div>
              <span className="display font-mono text-white" style={{ fontSize: "40px", letterSpacing: "-0.04em" }}>0</span>
              <span className="text-fog-500 ml-1 text-[14px]">RSD</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5 relative">
            {[
              "Neograničen broj konverzija",
              "PDF fakture i bankovski izvodi",
              "Folder watcher, višestruke fascikle",
              "Email podrška u roku od 24h",
              "Raiffeisen, Erste i custom banke",
              "Automatsko ažuriranje",
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-2.5 text-[13.5px] text-fog-300">
                <span className="h-5 w-5 rounded-md bg-brand-500/15 text-brand-400 flex items-center justify-center shrink-0">
                  <IcCheck size={11} stroke={2.4} />
                </span>
                {f}
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center gap-2 bg-ink-100 border border-white/[0.08] rounded-lg px-3 py-2.5 flex-1">
              <IcMail size={15} className="text-fog-600 shrink-0" />
              <span className="text-[14px] text-fog-700 select-none">vase.ime@firma.rs</span>
            </div>
            <Link href="/trial" className="btn btn-primary justify-center">
              Kreirajte nalog
              <IcArrow size={15} />
            </Link>
          </div>
          <p className="mt-3 text-[12px] text-fog-700 text-center sm:text-left">
            API token stiže u email za 2–3 minuta · bez kreditne kartice
          </p>
        </div>
      </div>
    </section>
  );
}

/* ===== PAGE ===== */
export default function HomePage() {
  return (
    <>
      <RevealInit />
      <Hero />
      <TrustBar />
      <HowItWorks />
      <FlowDiagram />
      <Features />
      <XmlPreview />
      <TrialCTA />
      <FaqSection />
    </>
  );
}
