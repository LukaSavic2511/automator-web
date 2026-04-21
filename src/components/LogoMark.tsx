export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <div
      className="rounded-[7px] bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/30 relative overflow-hidden shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 20 20"
        width={size * 0.5}
        height={size * 0.5}
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 6h12M4 10h8m-8 4h12" />
      </svg>
    </div>
  );
}
