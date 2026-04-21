// All other page sections
const { useEffect: useEff, useRef: useRf, useState: useSt } = React;

/* =============== HOOK: reveal on scroll =============== */
function useReveal() {
  useEff(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* =============== COUNT UP =============== */
function CountUp({ to, duration = 1200, suffix = "" }) {
  const [n, setN] = useSt(0);
  const ref = useRf(null);
  useEff(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      const start = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - start) / duration);
        setN(Math.round(p * to));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.disconnect();
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{n.toLocaleString('sr-RS')}{suffix}</span>;
}

/* =============== NAVBAR =============== */
function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-ink-0/70 border-b border-white/5">
      <div className="max-w-[1240px] mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="font-semibold tracking-tight text-white">Automator</span>
          <span className="ml-1.5 font-mono text-[10px] text-fog-600 border border-white/10 px-1.5 py-0.5 rounded">v1.4</span>
        </a>
        <nav className="hidden md:flex items-center gap-1 text-[13.5px] text-fog-500">
          {["Proizvod","Kako radi","Cene","Dokumentacija","Kontakt"].map(l => (
            <a key={l} href="#" className="px-3 py-1.5 rounded-md hover:text-white hover:bg-white/5 transition-colors">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#trial" className="hidden sm:inline-flex btn btn-ghost text-[13.5px] py-2 px-3">Pokrenite trial</a>
          <a href="#download" className="btn btn-primary text-[13.5px] py-2 px-3.5">
            <IconDownload size={15} stroke={1.8}/> Preuzmite
          </a>
        </div>
      </div>
    </header>
  );
}

function LogoMark() {
  return (
    <div className="h-7 w-7 rounded-[7px] bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/30 relative overflow-hidden">
      <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h12M4 10h8m-8 4h12"/>
      </svg>
    </div>
  );
}

/* =============== HERO =============== */
function Hero() {
  return (
    <section className="relative pt-20 pb-28 overflow-hidden">
      {/* background layers */}
      <div className="absolute inset-0 bg-grid mask-radial pointer-events-none"></div>
      <div className="hero-glow"></div>

      <div className="relative max-w-[1240px] mx-auto px-6">
        {/* Eyebrow */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 eyebrow px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.02]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400 pulse-dot"></span>
            <span>Automatizacija za srpsko računovodstvo</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="display display-xl text-center mt-7 text-white" style={{textWrap:'balance'}}>
          Zaboravite na<br/>
          <span className="relative">
            ručni unos faktura
            <svg className="absolute -bottom-2 left-0 w-full" height="14" viewBox="0 0 300 14" preserveAspectRatio="none">
              <path d="M2 8 Q 80 2, 150 6 T 298 7" stroke="url(#u)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <defs><linearGradient id="u" x1="0" x2="1"><stop offset="0" stopColor="#2563EB" stopOpacity="0"/><stop offset=".5" stopColor="#4C7DFF"/><stop offset="1" stopColor="#2563EB" stopOpacity="0"/></linearGradient></defs>
            </svg>
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-center mt-8 text-[17px] leading-relaxed text-fog-500" style={{textWrap:'pretty'}}>
          Automator čita vaše PDF fakture i bankovske izvode i konvertuje ih u XML —
          automatski, dok vi radite nešto drugo. Radi u pozadini, vi samo bacite fajl u fasciklu.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
          <a href="#download" className="btn btn-primary">
            <IconDownload size={16} stroke={1.8}/>
            Preuzmite besplatno
          </a>
          <a href="#trial" className="btn btn-ghost">
            Pokrenite 14-dnevni trial
            <IconArrowRight size={15}/>
          </a>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 mt-5 text-[12.5px] text-fog-600">
          <span className="inline-flex items-center gap-1.5"><IconWindows size={13}/> Windows 10 / 11</span>
          <span className="h-1 w-1 rounded-full bg-white/15"></span>
          <span>Trial 14 dana · bez kartice</span>
          <span className="h-1 w-1 rounded-full bg-white/15"></span>
          <span className="inline-flex items-center gap-1.5"><IconShield size={13}/> eFaktura kompatibilno</span>
        </div>

        {/* App mockup */}
        <div className="mt-20 max-w-[1080px] mx-auto float relative">
          <div className="absolute inset-x-12 -inset-y-8 bg-brand-500/10 blur-3xl rounded-[40px] pointer-events-none"></div>
          <div className="relative">
            <AppMock />
          </div>
          {/* floating callouts */}
          <CallOut className="hidden lg:flex absolute -left-14 top-[34%]"
            title="Watcher"
            body="Prepoznaje nove PDF-ove u fascikli i pokreće obradu automatski."
          />
          <CallOut className="hidden lg:flex absolute -right-16 top-[66%]"
            title="UBL 2.1 XML"
            body="Izlaz je spreman za eFaktura portal i vaš ERP."
            right
          />
        </div>
      </div>
    </section>
  );
}

function CallOut({ className = "", title, body, right }) {
  return (
    <div className={`${className} w-[220px] pointer-events-none`}>
      <div className="card p-3">
        <div className="eyebrow mb-1" style={{color:'#4C7DFF'}}>{title}</div>
        <div className="text-[12.5px] text-fog-300 leading-snug">{body}</div>
      </div>
      <svg className={`mt-1 ${right ? 'ml-auto' : ''}`} width="80" height="22" viewBox="0 0 80 22" fill="none">
        <path d={right ? "M78 2 Q 40 2, 2 20" : "M2 2 Q 40 2, 78 20"} stroke="#4C7DFF" strokeOpacity=".55" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="2 3"/>
        <circle cx={right ? 2 : 78} cy="20" r="2" fill="#4C7DFF"/>
      </svg>
    </div>
  );
}

/* =============== TRUST BAR =============== */
function TrustBar() {
  const items = [
    { label: "eFaktura standard RS", icon: <IconShield size={15}/> },
    { label: "UBL 2.1", icon: <IconDoc size={15}/> },
    { label: "Raiffeisen izvodi", icon: <IconBank size={15}/> },
    { label: "Erste izvodi", icon: <IconBank size={15}/> },
    { label: "Windows 10 / 11", icon: <IconWindows size={15}/> },
    { label: "API token", icon: <IconKey size={15}/> },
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

/* =============== HOW IT WORKS =============== */
function HowItWorks() {
  const steps = [
    {
      n: 1,
      title: "Instalirajte i unesite API token",
      body: "Preuzmite instalaciju, pokrenite je i unesite token iz trial emaila. Traje manje od dva minuta.",
      mono: "setx AUTOMATOR_TOKEN  auto_xxx1k",
      icon: <IconKey size={20}/>,
    },
    {
      n: 2,
      title: "Podesite fasciklu koju Automator prati",
      body: "Izaberite fasciklu gde stižu vaši PDF-ovi — fakture, bankovski izvodi, ugovori.",
      mono: "C:\\Računovodstvo\\Dolazno",
      icon: <IconFolder size={20}/>,
    },
    {
      n: 3,
      title: "Bacite PDF — XML izlaz je spreman za sekunde",
      body: "Automator čita PDF, izdvaja podatke i piše UBL 2.1 XML pored originalnog fajla.",
      mono: "Faktura-2026-0412.xml",
      icon: <IconBolt size={20}/>,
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
            <div key={i} className="reveal bg-ink-50 p-8 relative min-h-[300px] flex flex-col"
                 style={{transitionDelay: `${i*80}ms`}}>
              <div className="flex items-start justify-between mb-7">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-brand-500/12 border border-brand-500/20 flex items-center justify-center text-brand-400">
                    {s.icon}
                  </div>
                </div>
                <div className="display font-mono text-fog-700" style={{fontSize:'44px', letterSpacing:'-0.04em'}}>
                  <CountUp to={s.n} />
                </div>
              </div>
              <h3 className="text-white font-semibold text-[17px] leading-tight mb-2 tracking-tight">{s.title}</h3>
              <p className="text-fog-500 text-[14px] leading-relaxed flex-1">{s.body}</p>
              <div className="mt-6 font-mono text-[11.5px] text-fog-300 bg-ink-100 border border-white/5 rounded-md px-3 py-2 overflow-hidden">
                <span className="text-fog-700 select-none">$ </span>{s.mono}<span className="caret text-brand-400">▎</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============== FLOW DIAGRAM =============== */
function FlowDiagram() {
  return (
    <section className="py-24 border-y border-white/5 bg-ink-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine mask-radial pointer-events-none"></div>
      <div className="max-w-[1240px] mx-auto px-6 relative">
        <div className="reveal text-center mb-12">
          <div className="eyebrow mb-3">Put fajla</div>
          <h2 className="display display-m text-white max-w-2xl mx-auto">Od PDF-a u vašem inboxu — do uvoza u ERP</h2>
        </div>

        <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 items-center">
          <FlowNode icon={<IconMail size={22}/>} label="PDF u inboxu" caption="Faktura-2026-0412.pdf" />
          <FlowArrow />
          <FlowNode
            highlight
            icon={<IconCpu size={22}/>}
            label="Automator"
            caption="čita → validira → piše XML"
          />
          <FlowArrow />
          <FlowNode icon={<IconTerminal size={22}/>} label="ERP sistem" caption="UBL 2.1 · spremno za uvoz" />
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

function FlowNode({ icon, label, caption, highlight }) {
  return (
    <div className={`reveal card p-5 text-center ${highlight ? 'border-brand-500/30 bg-brand-500/5' : ''}`}>
      <div className={`mx-auto mb-3 h-12 w-12 rounded-xl flex items-center justify-center
        ${highlight ? 'bg-brand-500/15 text-brand-400' : 'bg-white/[0.03] text-fog-300'}`}>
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
        <path d="M0 5h34m-5-4 5 4-5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}
function MiniStat({ label, value, mono }) {
  return (
    <div className="reveal card p-5 flex items-baseline justify-between">
      <span className="text-fog-500 text-[13.5px]">{label}</span>
      <span className={`${mono ? 'font-mono' : ''} text-white text-[22px] font-semibold tracking-tight`}>{value}</span>
    </div>
  );
}

/* =============== FEATURES =============== */
function Features() {
  const feats = [
    { icon: <IconDoc size={18}/>, title: "PDF fakture → UBL 2.1 XML",
      body: "Pun opseg polja iz srpske e-fakture: prodavac, kupac, stavke, PDV stope, rokovi, pozivi na broj." },
    { icon: <IconBank size={18}/>, title: "PDF bankovski izvodi → XML",
      body: "Svaka stavka izvoda pretvara se u strukturirani zapis za knjiženje u vaš računovodstveni sistem." },
    { icon: <IconShield size={18}/>, title: "Raiffeisen & Erste podrška",
      body: "Unapred naučeno na formatima Raiffeisen i Erste banke. Dodajemo nove banke na zahtev." },
    { icon: <IconFolder size={18}/>, title: "Automatski folder watcher",
      body: "Nadgleda više fascikli istovremeno. Detektuje nove fajlove bez ručnog pokretanja." },
    { icon: <IconTray size={18}/>, title: "Radi u pozadini (system tray)",
      body: "Minimalno trošenje resursa. Ikona u tray-u pokazuje status — zeleno znači da obrađuje." },
    { icon: <IconKey size={18}/>, title: "Siguran API token",
      body: "Jedinstveni token po nalogu, opoziv u jednom kliku. Šifrovan transport, nikakvi podaci se ne čuvaju." },
  ];
  return (
    <section className="py-24" id="karakteristike">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="reveal mb-14 grid md:grid-cols-[auto_1fr] gap-8 items-end">
          <div>
            <div className="eyebrow mb-3">Funkcionalnosti</div>
            <h2 className="display display-l text-white max-w-2xl">Sve što vam treba za<br/>konverziju u XML</h2>
          </div>
          <p className="text-fog-500 text-[15px] max-w-md md:justify-self-end md:text-right leading-relaxed">
            Dizajnirano za dnevni rad računovođa — ne za konsultante i integracije.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
          {feats.map((f, i) => (
            <div key={i} className="reveal bg-ink-50 card-hover p-7 min-h-[200px]"
                 style={{transitionDelay: `${(i%3)*60}ms`, borderRadius: 0, borderColor: 'transparent', background: 'transparent'}}>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-9 w-9 rounded-lg bg-white/[0.035] border border-white/8 flex items-center justify-center text-brand-400">
                  {f.icon}
                </div>
                <div className="font-mono text-[11px] text-fog-700">0{i+1}</div>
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

/* =============== CODE/XML PREVIEW =============== */
function XmlPreview() {
  return (
    <section className="py-24 border-t border-white/5">
      <div className="max-w-[1240px] mx-auto px-6 grid lg:grid-cols-[1fr_1.2fr] gap-14 items-center">
        <div className="reveal">
          <div className="eyebrow mb-3">Izlaz</div>
          <h2 className="display display-m text-white mb-5 tracking-tight">Valjan UBL 2.1 XML —<br/>bez ručnih ispravki</h2>
          <p className="text-fog-500 text-[15px] leading-relaxed mb-7">
            Svaki XML prolazi kroz šemu srpske eFakture pre nego što se zapiše na disk.
            Ako podatak nedostaje ili je neispravan, Automator ga označi i ostavlja fajl u <span className="font-mono text-fog-300">/proveri</span> fascikli.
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
                  <IconCheck size={12} stroke={2.4}/>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal card overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
            <span className="h-2 w-2 rounded-full bg-white/15"></span>
            <span className="h-2 w-2 rounded-full bg-white/15"></span>
            <span className="h-2 w-2 rounded-full bg-white/15"></span>
            <span className="ml-2 font-mono text-[11px] text-fog-600">Faktura-2026-0412.xml</span>
            <span className="ml-auto font-mono text-[10px] text-emerald-300/80 bg-emerald-500/10 border border-emerald-400/20 px-1.5 py-0.5 rounded">VALID</span>
          </div>
          <pre className="text-[12.5px] leading-relaxed p-5 overflow-x-auto font-mono no-scrollbar"><code>
<span className="text-fog-700">&lt;?xml version="1.0" encoding="UTF-8"?&gt;</span>{"\n"}
<span className="text-brand-400">&lt;Invoice</span> <span className="text-amber-300/80">xmlns</span>=<span className="text-emerald-300/80">"urn:oasis:...UBL:2.1"</span><span className="text-brand-400">&gt;</span>{"\n"}
{"  "}<span className="text-brand-400">&lt;cbc:ID&gt;</span><span className="text-white">2026-0412</span><span className="text-brand-400">&lt;/cbc:ID&gt;</span>{"\n"}
{"  "}<span className="text-brand-400">&lt;cbc:IssueDate&gt;</span><span className="text-white">2026-04-18</span><span className="text-brand-400">&lt;/cbc:IssueDate&gt;</span>{"\n"}
{"  "}<span className="text-brand-400">&lt;cac:AccountingSupplierParty&gt;</span>{"\n"}
{"    "}<span className="text-brand-400">&lt;cbc:Name&gt;</span><span className="text-white">MT-Komerc d.o.o.</span><span className="text-brand-400">&lt;/cbc:Name&gt;</span>{"\n"}
{"    "}<span className="text-brand-400">&lt;cbc:CompanyID&gt;</span><span className="text-white">107412890</span><span className="text-brand-400">&lt;/cbc:CompanyID&gt;</span>{"\n"}
{"  "}<span className="text-brand-400">&lt;/cac:AccountingSupplierParty&gt;</span>{"\n"}
{"  "}<span className="text-brand-400">&lt;cac:InvoiceLine&gt;</span>{"\n"}
{"    "}<span className="text-brand-400">&lt;cbc:LineExtensionAmount</span> <span className="text-amber-300/80">currencyID</span>=<span className="text-emerald-300/80">"RSD"</span><span className="text-brand-400">&gt;</span><span className="text-white">284500.00</span><span className="text-brand-400">&lt;/…&gt;</span>{"\n"}
{"  "}<span className="text-brand-400">&lt;/cac:InvoiceLine&gt;</span>{"\n"}
<span className="text-brand-400">&lt;/Invoice&gt;</span><span className="caret text-brand-400">▎</span>
          </code></pre>
        </div>
      </div>
    </section>
  );
}

/* =============== TRIAL / PRICING =============== */
function Trial() {
  return (
    <section className="py-24 relative" id="trial">
      <div className="absolute inset-0 bg-grid mask-radial opacity-60 pointer-events-none"></div>
      <div className="max-w-[720px] mx-auto px-6 relative">
        <div className="reveal text-center mb-10">
          <div className="eyebrow mb-3">Probajte bez obaveze</div>
          <h2 className="display display-l text-white">14-dnevni trial — besplatno</h2>
          <p className="mt-5 text-fog-500 text-[15px] max-w-md mx-auto">Pun pristup, bez kartice. API token stiže na email za par minuta.</p>
        </div>

        <div className="reveal card p-8 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-brand-500/12 blur-3xl pointer-events-none"></div>
          <div className="flex items-baseline justify-between mb-6 relative">
            <div>
              <div className="text-white text-[20px] font-semibold tracking-tight">Trial plan</div>
              <div className="text-fog-600 text-[13px] mt-0.5">Puna funkcionalnost, 14 dana</div>
            </div>
            <div>
              <span className="display font-mono text-white" style={{fontSize:'40px', letterSpacing:'-0.04em'}}>0</span>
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
                  <IconCheck size={11} stroke={2.4}/>
                </span>
                {f}
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center gap-2 bg-ink-100 border border-white/8 rounded-lg px-3 py-2.5 flex-1">
              <IconMail size={15} className="text-fog-600"/>
              <input className="bg-transparent outline-none text-[14px] text-white placeholder:text-fog-700 w-full"
                defaultValue="vase.ime@firma.rs" />
            </div>
            <a href="#" className="btn btn-primary justify-center">
              Kreirajte nalog
              <IconArrowRight size={15}/>
            </a>
          </div>
          <p className="mt-3 text-[12px] text-fog-700 text-center sm:text-left">API token stiže u email za 2-3 minuta · bez kreditne kartice</p>
        </div>
      </div>
    </section>
  );
}

/* =============== FAQ =============== */
function Faq() {
  const items = [
    { q: "Da li moji fajlovi odlaze u cloud?", a: "Da — PDF sadržaj se šalje na naš API radi OCR i ekstrakcije polja preko HTTPS-a. Ne čuvamo fajlove trajno; brišu se odmah nakon obrade. Za on-prem ekstrakciju pišite nam." },
    { q: "Koje banke su podržane za izvode?", a: "Raiffeisen i Erste su out-of-the-box. Druge banke dodajemo na zahtev — pošaljite nam tri uzorka PDF izvoda i aktiviramo podršku u roku od nekoliko dana." },
    { q: "Da li XML prolazi validaciju na eFaktura portalu?", a: "Da. Svaki fajl validiramo po zvaničnoj XSD šemi pre nego što se zapiše. Fajlovi koji ne prođu validaciju završe u /proveri fascikli sa opisom greške." },
    { q: "Šta se dešava nakon 14 dana?", a: "Konverzije se zaustavljaju dok ne pređete na plaćeni plan. Vaša podešavanja ostaju netaknuta i nastavljate tamo gde ste stali." },
  ];
  const [open, setOpen] = useSt(0);
  return (
    <section className="py-24 border-t border-white/5">
      <div className="max-w-[880px] mx-auto px-6">
        <div className="reveal text-center mb-12">
          <div className="eyebrow mb-3">Česta pitanja</div>
          <h2 className="display display-m text-white">Stvari koje računovođe pitaju</h2>
        </div>
        <div className="reveal divide-y divide-white/5 border-y border-white/5">
          {items.map((it, i) => (
            <button key={i}
              onClick={() => setOpen(open === i ? -1 : i)}
              className="w-full text-left py-5 flex items-start gap-4 group">
              <span className="font-mono text-[12px] text-fog-700 pt-1 w-8 shrink-0">0{i+1}</span>
              <div className="flex-1">
                <div className="text-white text-[16px] font-medium tracking-tight">{it.q}</div>
                {open === i && (
                  <div className="mt-2 text-fog-500 text-[14px] leading-relaxed" style={{textWrap:'pretty'}}>{it.a}</div>
                )}
              </div>
              <IconChevron size={16} className={`text-fog-600 mt-1 transition-transform ${open === i ? 'rotate-90' : ''}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============== FOOTER =============== */
function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-0 relative overflow-hidden">
      <div className="absolute inset-x-0 -top-28 h-40 bg-grid mask-fade-b opacity-40 pointer-events-none"></div>
      <div className="max-w-[1240px] mx-auto px-6 py-16 relative">
        <div className="grid md:grid-cols-[1.3fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <LogoMark />
              <span className="font-semibold text-white">Automator</span>
            </div>
            <p className="text-fog-500 text-[13.5px] leading-relaxed max-w-xs">
              PDF → XML za srpsko računovodstvo. Desktop aplikacija za Windows.
            </p>
            <div className="mt-5 flex items-center gap-2 text-[12px] text-fog-700 font-mono">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot"></span>
              svi servisi operativni
            </div>
          </div>
          <FooterCol title="Proizvod" items={["Preuzimanje","Trial","Cene","Changelog","Status"]}/>
          <FooterCol title="Resursi" items={["Dokumentacija","API reference","Podržane banke","Video vodiči"]}/>
          <FooterCol title="Kompanija" items={["Kontakt","Privatnost","Uslovi korišćenja","podrska@automator.rs"]}/>
        </div>
        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-fog-700">
          <div>© 2026 Automator · Napravljeno u Beogradu</div>
          <div className="flex items-center gap-4 font-mono">
            <span>v1.4.2</span>
            <span>·</span>
            <span>Windows 10 / 11</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
function FooterCol({ title, items }) {
  return (
    <div>
      <div className="eyebrow mb-3" style={{fontSize:'10.5px'}}>{title}</div>
      <ul className="space-y-2 text-[13.5px] text-fog-500">
        {items.map((l, i) => <li key={i}><a href="#" className="hover:text-white transition-colors">{l}</a></li>)}
      </ul>
    </div>
  );
}

Object.assign(window, {
  useReveal, CountUp, Navbar, Hero, TrustBar, HowItWorks, FlowDiagram,
  Features, XmlPreview, Trial, Faq, Footer,
});
