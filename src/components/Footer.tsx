import Link from "next/link";
import { LogoMark } from "./LogoMark";
import { CONTACT_EMAIL } from "@/lib/site";

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="eyebrow mb-3" style={{ fontSize: "10.5px" }}>{title}</div>
      <ul className="space-y-2 text-[13.5px] text-fog-500">
        {items.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-0 relative overflow-hidden">
      <div className="absolute inset-x-0 -top-28 h-40 bg-grid mask-fade-b opacity-40 pointer-events-none" />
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
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" />
              svi servisi operativni
            </div>
          </div>

          <FooterCol
            title="Proizvod"
            items={[
              { label: "Preuzimanje", href: "/download" },
              { label: "Trial", href: "/trial" },
              { label: "Changelog", href: "/download#changelog" },
            ]}
          />
          <FooterCol
            title="Resursi"
            items={[
              { label: "Dokumentacija", href: "/docs" },
              { label: "Brzi start", href: "/docs" },
              { label: "Podržane banke", href: "/docs#banke" },
            ]}
          />
          <FooterCol
            title="Kompanija"
            items={[
              { label: "Kontakt", href: `mailto:${CONTACT_EMAIL}` },
              { label: "Privatnost", href: "#" },
              { label: "Uslovi korišćenja", href: "#" },
            ]}
          />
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
