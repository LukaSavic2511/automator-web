"use client";

import { useState } from "react";

const ITEMS = [
  {
    q: "Da li moji fajlovi odlaze u cloud?",
    a: "Da — PDF sadržaj se šalje na naš API radi OCR i ekstrakcije polja preko HTTPS-a. Ne čuvamo fajlove trajno; brišu se odmah nakon obrade. Za on-prem ekstrakciju pišite nam.",
  },
  {
    q: "Koje banke su podržane za izvode?",
    a: "AIK, Erste, Halkbank, Intesa i NLB su podržane iz koraka. Ostale banke dodajemo na zahtev — pošaljite nam tri uzorka PDF izvoda i aktiviramo podršku u roku od nekoliko dana.",
  },
  {
    q: "Da li XML prolazi validaciju na eFaktura portalu?",
    a: "Da. Svaki fajl validiramo po zvaničnoj XSD šemi pre nego što se zapiše. Fajlovi koji ne prođu validaciju završe u /proveri fascikli sa opisom greške.",
  },
  {
    q: "Šta se dešava kad trial istekne?",
    a: "Konverzije se zaustavljaju dok ne pređete na plaćeni plan. Vaša podešavanja ostaju netaknuta i nastavljate tamo gde ste stali.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-24 border-t border-white/5">
      <div className="max-w-[880px] mx-auto px-6">
        <div className="reveal text-center mb-12">
          <div className="eyebrow mb-3">Česta pitanja</div>
          <h2 className="display display-m text-white">Stvari koje računovođe pitaju</h2>
        </div>

        <div className="reveal divide-y divide-white/5 border-y border-white/5">
          {ITEMS.map((it, i) => (
            <button
              key={i}
              onClick={() => setOpen(open === i ? -1 : i)}
              className="w-full text-left py-5 flex items-start gap-4 group cursor-pointer"
            >
              <span className="font-mono text-[12px] text-fog-700 pt-1 w-8 shrink-0">0{i + 1}</span>
              <div className="flex-1">
                <div className="text-white text-[16px] font-medium tracking-tight">{it.q}</div>
                {open === i && (
                  <div className="mt-2 text-fog-500 text-[14px] leading-relaxed">{it.a}</div>
                )}
              </div>
              <svg
                viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor"
                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                className={`text-fog-600 mt-1 transition-transform ${open === i ? "rotate-90" : ""}`}
              >
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
