import { CONTACT_EMAIL } from "@/lib/site";

// Sajt je statički (GitHub Pages), pa prijava za trial ide mejlom
// umesto preko forme. Stara forma (upis u Neon) je u istoriji gita.

export function TrialForm() {
  return (
    <div className="space-y-5">
      <p className="text-[14px] text-fog-300 leading-relaxed">
        Pošaljite mejl sa imenom i prezimenom i nazivom kompanije na adresu:
      </p>

      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="block card px-4 py-3 text-center text-[16px] font-medium text-white hover:text-brand-400 break-all"
      >
        {CONTACT_EMAIL}
      </a>

      <p className="text-[13.5px] text-fog-500 leading-relaxed">
        Javićemo vam se sa API tokenom u najkraćem roku. U međuvremenu možete{" "}
        <a href="/download" className="text-brand-400 hover:underline">preuzeti Automator</a>{" "}
        — token unesite čim vam stigne.
      </p>

      <p className="text-[12px] text-fog-700 text-center">
        Prihvatate Uslove korišćenja. Bez kreditne kartice.
      </p>
    </div>
  );
}
