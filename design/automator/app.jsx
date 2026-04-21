// Root app — stitches it all together with Tweaks panel

const TWEAKS_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentHue": "blue",
  "showFlow": true,
  "showFaq": true,
  "showXmlPreview": true,
  "heroVariant": "live-mockup"
}/*EDITMODE-END*/;

const HUES = {
  blue:   { 400: '#4C7DFF', 500: '#2563EB', 600: '#1E51D0', 700: '#1A46B5' },
  violet: { 400: '#8B7DFF', 500: '#6A52E0', 600: '#553FC2', 700: '#44329E' },
  cyan:   { 400: '#3FC9D9', 500: '#0FA9BE', 600: '#0D8A9B', 700: '#0B6F7D' },
  amber:  { 400: '#F8B94A', 500: '#E89E12', 600: '#C98411', 700: '#9E680D' },
};

function applyHue(h) {
  const v = HUES[h] || HUES.blue;
  const r = document.documentElement.style;
  // override tailwind brand-* utilities through CSS vars by rewriting classes not feasible at runtime,
  // so we toggle a scoped CSS rule
  let el = document.getElementById('hue-override');
  if (!el) { el = document.createElement('style'); el.id = 'hue-override'; document.head.appendChild(el); }
  el.textContent = `
    .text-brand-400, .text-brand-500 { color: ${v[400]} !important; }
    .bg-brand-400 { background-color: ${v[400]} !important; }
    .bg-brand-500 { background-color: ${v[500]} !important; }
    .bg-brand-600 { background-color: ${v[600]} !important; }
    .border-brand-500\\/20, .border-brand-500\\/25, .border-brand-500\\/30 { border-color: ${v[500]}40 !important; }
    .bg-brand-500\\/5 { background-color: ${v[500]}0d !important; }
    .bg-brand-500\\/8 { background-color: ${v[500]}14 !important; }
    .bg-brand-500\\/10, .bg-brand-500\\/12 { background-color: ${v[500]}1f !important; }
    .bg-brand-500\\/15 { background-color: ${v[500]}26 !important; }
    .from-brand-400 { --tw-gradient-from: ${v[400]} var(--tw-gradient-from-position); --tw-gradient-to: ${v[400]}00 var(--tw-gradient-to-position); --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to); }
    .to-brand-600 { --tw-gradient-to: ${v[600]} var(--tw-gradient-to-position); }
    .btn-primary { background: ${v[500]} !important;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(0,0,0,0.20), 0 1px 0 rgba(0,0,0,0.4), 0 10px 30px -10px ${v[500]}8c !important; }
    .btn-primary:hover { background: ${v[400]} !important; }
    .shadow-brand-500\\/30, .shadow-brand-600\\/30 { box-shadow: 0 10px 40px -10px ${v[500]}4d !important; }
    .bg-brand-500\\/12 { background-color: ${v[500]}1f !important; }
  `;
}

function App() {
  const [tweaks, setTweaks] = React.useState(TWEAKS_DEFAULTS);
  const [panelOpen, setPanelOpen] = React.useState(false);

  useReveal();

  React.useEffect(() => { applyHue(tweaks.accentHue); }, [tweaks.accentHue]);

  React.useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.type === '__activate_edit_mode') setPanelOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setPanelOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const update = (patch) => {
    const next = { ...tweaks, ...patch };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
  };

  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <HowItWorks />
      {tweaks.showFlow && <FlowDiagram />}
      <Features />
      {tweaks.showXmlPreview && <XmlPreview />}
      <Trial />
      {tweaks.showFaq && <Faq />}
      <Footer />

      {panelOpen && (
        <div className="tweaks open">
          <div className="flex items-center justify-between mb-3">
            <div className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-fog-500">Tweaks</div>
            <button onClick={() => setPanelOpen(false)} className="text-fog-600 hover:text-white"><IconX size={14}/></button>
          </div>

          <h4>Boja akcenta</h4>
          <div className="grid grid-cols-4 gap-1.5 mb-4">
            {Object.entries(HUES).map(([k, v]) => (
              <button key={k}
                onClick={() => update({ accentHue: k })}
                className={`swatch ${tweaks.accentHue === k ? 'sel' : ''}`}
                style={{ background: v[500] }}
                title={k}
              />
            ))}
          </div>

          <h4>Sekcije</h4>
          <div className="space-y-1">
            <ToggleRow label="Flow dijagram" value={tweaks.showFlow} onChange={v => update({ showFlow: v })}/>
            <ToggleRow label="XML pregled" value={tweaks.showXmlPreview} onChange={v => update({ showXmlPreview: v })}/>
            <ToggleRow label="FAQ" value={tweaks.showFaq} onChange={v => update({ showFaq: v })}/>
          </div>
        </div>
      )}
    </>
  );
}

function ToggleRow({ label, value, onChange }) {
  return (
    <label className="flex items-center justify-between py-1 cursor-pointer">
      <span className="text-fog-300 text-[13px]">{label}</span>
      <button onClick={() => onChange(!value)}
        className={`w-9 h-5 rounded-full transition-colors relative ${value ? 'bg-brand-500' : 'bg-white/10'}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${value ? 'translate-x-4' : 'translate-x-0.5'}`}></span>
      </button>
    </label>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
