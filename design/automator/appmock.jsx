// Live-feeling app mockup for the hero
const { useState, useEffect, useRef } = React;

const SAMPLE_FILES = [
  { name: "Faktura-2026-0412.pdf", issuer: "MT-Komerc d.o.o.", amount: "284.500,00 RSD", status: "ok" },
  { name: "Izvod-Raiffeisen-04.pdf", issuer: "Raiffeisen Banka", amount: "12 stavki", status: "ok", kind: "bank" },
  { name: "Faktura-Telekom-0399.pdf", issuer: "Telekom Srbija a.d.", amount: "4.829,00 RSD", status: "ok" },
  { name: "Faktura-BIRO-0214.pdf", issuer: "Biro Plus d.o.o.", amount: "73.220,00 RSD", status: "ok" },
  { name: "Izvod-Erste-04.pdf", issuer: "Erste Bank", amount: "8 stavki", status: "ok", kind: "bank" },
  { name: "Faktura-Uniqa-0921.pdf", issuer: "Uniqa osiguranje", amount: "19.800,00 RSD", status: "ok" },
  { name: "Faktura-Metro-1144.pdf", issuer: "Metro C&C Srbija", amount: "421.600,00 RSD", status: "ok" },
  { name: "Faktura-NIS-0820.pdf", issuer: "NIS a.d.", amount: "56.340,00 RSD", status: "ok" },
];

function AppMock() {
  const [rows, setRows] = useState([
    { ...SAMPLE_FILES[2], age: 142, id: 'a' },
    { ...SAMPLE_FILES[3], age: 320, id: 'b' },
    { ...SAMPLE_FILES[4], age: 540, id: 'c' },
    { ...SAMPLE_FILES[5], age: 900, id: 'd' },
  ]);
  const [processing, setProcessing] = useState(null);
  const [counter, setCounter] = useState(1247);
  const tick = useRef(0);

  useEffect(() => {
    const loop = setInterval(() => {
      tick.current += 1;
      // Every ~6s, add a new file processed
      if (tick.current % 6 === 0) {
        const pool = [SAMPLE_FILES[0], SAMPLE_FILES[1], SAMPLE_FILES[6], SAMPLE_FILES[7]];
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const newId = Math.random().toString(36).slice(2, 7);
        setProcessing({ ...pick, id: newId });
        setTimeout(() => {
          setProcessing(null);
          setRows(r => [{ ...pick, age: 1, id: newId }, ...r.slice(0, 5)]);
          setCounter(c => c + 1);
        }, 2200);
      }
      // age rows each second
      setRows(r => r.map(x => ({ ...x, age: x.age + 1 })));
    }, 1000);
    return () => clearInterval(loop);
  }, []);

  const fmtAge = (s) => {
    if (s < 5) return "upravo sad";
    if (s < 60) return `pre ${s}s`;
    if (s < 3600) return `pre ${Math.floor(s/60)}m`;
    return `pre ${Math.floor(s/3600)}h`;
  };

  return (
    <div className="rounded-2xl overflow-hidden app-shadow bg-ink-100 text-[13px]">
      {/* Titlebar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-white/5 bg-ink-200/60">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15"></span>
        </div>
        <div className="flex-1 text-center font-mono text-[11px] text-fog-600">automator.exe — C:\Računovodstvo\Aktivni</div>
        <div className="flex items-center gap-1.5 text-[11px] text-fog-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot"></span>
          aktivan
        </div>
      </div>

      <div className="grid grid-cols-[180px_1fr]">
        {/* Sidebar */}
        <div className="border-r border-white/5 bg-ink-100/80 p-3 flex flex-col gap-0.5 text-[13px]">
          <SideItem icon={<IconGear size={14}/>} label="Nadzor" />
          <SideItem icon={<IconFolder size={14}/>} label="Aktivne fascikle" active count="3" />
          <SideItem icon={<IconDoc size={14}/>} label="Konverzije" count={counter.toLocaleString('sr-RS')}/>
          <SideItem icon={<IconBank size={14}/>} label="Banke" />
          <SideItem icon={<IconKey size={14}/>} label="API token" />
          <div className="mt-auto pt-3 border-t border-white/5 mt-4">
            <div className="text-[10px] font-mono text-fog-700 uppercase tracking-widest mb-1.5">Status</div>
            <div className="text-[11px] text-fog-500 flex justify-between"><span>Mem</span><span className="font-mono">34 MB</span></div>
            <div className="text-[11px] text-fog-500 flex justify-between"><span>CPU</span><span className="font-mono">0.4%</span></div>
          </div>
        </div>

        {/* Main */}
        <div className="p-4 pt-3.5 bg-ink-50">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-white font-medium">Aktivne fascikle</div>
              <div className="text-[11px] text-fog-600 font-mono">3 fascikle · 1 obrađuje</div>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-fog-500">
              <span className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-400/15">AUTO</span>
              <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10">UBL 2.1</span>
            </div>
          </div>

          {/* Watched folder strip */}
          <div className="rounded-lg border border-white/5 bg-ink-100 p-3 mb-3">
            <div className="flex items-center gap-2 mb-1.5">
              <IconFolder size={13} className="text-brand-400" />
              <span className="font-mono text-[11px] text-fog-300">C:\Računovodstvo\Aktivni\Dolazno</span>
              <span className="ml-auto text-[10px] font-mono text-fog-700">nadgledanje · 4.2s</span>
            </div>
            {processing ? (
              <div className="rounded-md bg-brand-500/8 border border-brand-500/25 px-2.5 py-2 mt-1">
                <div className="flex items-center gap-2">
                  <svg width="12" height="12" viewBox="0 0 24 24" className="animate-spin text-brand-400"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" fill="none" strokeDasharray="18 60" /></svg>
                  <span className="text-[11.5px] font-mono text-white">{processing.name}</span>
                  <span className="ml-auto text-[10.5px] text-brand-400 font-mono">PDF → XML…</span>
                </div>
                <div className="mt-1.5 h-0.5 rounded bg-white/5 overflow-hidden">
                  <div className="h-full bg-brand-500" style={{animation:"progress 2.2s linear forwards"}}></div>
                </div>
              </div>
            ) : (
              <div className="rounded-md border border-dashed border-white/8 px-2.5 py-2 mt-1 text-[11px] text-fog-700 font-mono text-center">čekam nove fajlove…</div>
            )}
          </div>

          {/* Recent conversions */}
          <div className="flex items-center justify-between px-1 mb-1.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-fog-700">Skorašnje konverzije</div>
            <div className="text-[11px] font-mono text-fog-600">danas: {counter.toLocaleString('sr-RS')}</div>
          </div>
          <div className="space-y-1.5 min-h-[180px]">
            {rows.slice(0, 5).map((r, i) => (
              <div key={r.id} className={`flex items-center gap-2.5 px-3 py-2 rounded-md bg-ink-100 border border-white/5 ${i===0 && r.age < 3 ? 'dropin' : ''}`}>
                {r.kind === 'bank' ? <IconBank size={13} className="text-fog-500"/> : <IconDoc size={13} className="text-fog-500"/>}
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[11.5px] text-white truncate">{r.name}</div>
                  <div className="text-[10.5px] text-fog-600 truncate">{r.issuer} · {r.amount}</div>
                </div>
                <span className="text-[10px] font-mono text-fog-700">{fmtAge(r.age)}</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-300/90 bg-emerald-500/8 border border-emerald-400/15 px-1.5 py-0.5 rounded">
                  <IconCheck size={9} stroke={2.4}/> XML
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tray strip */}
      <div className="flex items-center gap-3 px-4 py-2 border-t border-white/5 bg-ink-100/80 text-[11px] font-mono text-fog-600">
        <IconTray size={12}/>
        <span>radi u system tray-u</span>
        <span className="text-fog-700">·</span>
        <span>Windows 11</span>
        <span className="ml-auto">v1.4.2</span>
      </div>
    </div>
  );
}

function SideItem({ icon, label, active, count }) {
  return (
    <div className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12.5px]
      ${active ? 'bg-white/5 text-white' : 'text-fog-500 hover:text-fog-300'}`}>
      <span className={active ? "text-brand-400" : ""}>{icon}</span>
      <span>{label}</span>
      {count && <span className="ml-auto font-mono text-[10.5px] text-fog-700">{count}</span>}
    </div>
  );
}

Object.assign(window, { AppMock });
