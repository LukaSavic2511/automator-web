// Minimal stroke icon set — 1.5px strokes, 24px viewBox
const Icon = ({ d, children, size = 18, stroke = 1.6, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
       strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className}>
    {d ? <path d={d} /> : children}
  </svg>
);

const IconFolder = (p) => <Icon {...p}><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.2a2 2 0 0 1 1.4.6l1.3 1.4H18.5A2.5 2.5 0 0 1 21 9.5v8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-10Z"/></Icon>;
const IconDoc = (p) => <Icon {...p}><path d="M7 3h7l5 5v11.5A1.5 1.5 0 0 1 17.5 21h-10A1.5 1.5 0 0 1 6 19.5v-15A1.5 1.5 0 0 1 7.5 3Z"/><path d="M14 3v5h5"/></Icon>;
const IconDownload = (p) => <Icon {...p}><path d="M12 4v12m0 0 4-4m-4 4-4-4M4 19h16"/></Icon>;
const IconArrowRight = (p) => <Icon {...p}><path d="M5 12h14m-6-6 6 6-6 6"/></Icon>;
const IconArrowDown = (p) => <Icon {...p}><path d="M12 5v14m0 0 6-6m-6 6-6-6"/></Icon>;
const IconCheck = (p) => <Icon {...p}><path d="M4 12.5 10 18 20 7"/></Icon>;
const IconShield = (p) => <Icon {...p}><path d="M12 3 4.5 6v6c0 5 3.5 8 7.5 9 4-1 7.5-4 7.5-9V6L12 3Z"/><path d="m9.5 12.2 1.8 1.8 3.2-3.6"/></Icon>;
const IconEye = (p) => <Icon {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></Icon>;
const IconTray = (p) => <Icon {...p}><rect x="3" y="4" width="18" height="12" rx="1.8"/><path d="M3 12h5l1.5 2h5l1.5-2h5M8 20h8"/></Icon>;
const IconCpu = (p) => <Icon {...p}><rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9" y="9" width="6" height="6" rx="0.5"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/></Icon>;
const IconBank = (p) => <Icon {...p}><path d="M3 10 12 4l9 6"/><path d="M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18"/></Icon>;
const IconBolt = (p) => <Icon {...p}><path d="m13 3-8 11h6l-1 7 8-11h-6l1-7Z"/></Icon>;
const IconKey = (p) => <Icon {...p}><circle cx="8" cy="14" r="4"/><path d="m11 12 9-9m-3 3 2 2m-5 0 2 2"/></Icon>;
const IconTerminal = (p) => <Icon {...p}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m5 0h5"/></Icon>;
const IconGear = (p) => <Icon {...p}><circle cx="12" cy="12" r="3.2"/><path d="M12 3v2.5M12 18.5V21M21 12h-2.5M5.5 12H3m15.36-6.36-1.77 1.77M7.41 16.59 5.64 18.36m0-12.72 1.77 1.77m10.36 8.82 1.77 1.77"/></Icon>;
const IconWindows = (p) => <Icon {...p}><path d="M3 5.5 10.5 4v7.5H3zM10.5 4 21 3v8.5H10.5zM3 12.5h7.5V20L3 18.5zM10.5 12.5H21V21l-10.5-1.5z"/></Icon>;
const IconChevron = (p) => <Icon {...p}><path d="m9 6 6 6-6 6"/></Icon>;
const IconX = (p) => <Icon {...p}><path d="M6 6l12 12M18 6 6 18"/></Icon>;
const IconMail = (p) => <Icon {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></Icon>;
const IconMenu = (p) => <Icon {...p}><path d="M4 7h16M4 12h16M4 17h16"/></Icon>;

Object.assign(window, {
  Icon, IconFolder, IconDoc, IconDownload, IconArrowRight, IconArrowDown,
  IconCheck, IconShield, IconEye, IconTray, IconCpu, IconBank, IconBolt,
  IconKey, IconTerminal, IconGear, IconWindows, IconChevron, IconX,
  IconMail, IconMenu,
});
