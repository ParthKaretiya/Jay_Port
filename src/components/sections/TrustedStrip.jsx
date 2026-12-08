import React from "react";
import Container from "../ui/Container";

const TRUSTED_PARTNERS = [
  { name: "LDCE AHMEDABAD", subtitle: "B.E. CIVIL '26" },
  { name: "1 YR CIVIL FIELD", subtitle: "SITE · BBS · CAD" },
  { name: "BHAVNAGAR · JASDAN", subtitle: "DIAMOND MARKET" },
  { name: "AMRELI · SURAT", subtitle: "DIAMOND TRADE" },
  { name: "AUTOCAD & ETABS", subtitle: "BOQ & DRAFTING" },
  { name: "4Cs ASSORTMENT", subtitle: "10X LOUPE QA" },
];

export function TrustedStrip() {
  return (
    <section
      aria-label="Credentials and Market Presence"
      className="border-b border-zinc-300 bg-zinc-50 py-10"
    >
      <Container>
        <p className="text-center font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500">
          L.D. College Civil &apos;26 · Family Diamond Business with Mr. Ashokbhai Karetiya
        </p>

        <div className="mt-7 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {TRUSTED_PARTNERS.map((item) => (
            <div
              key={item.name}
              className="flex flex-col items-center justify-center text-center opacity-85 transition-opacity duration-200 hover:opacity-100"
            >
              <span className="font-display text-sm font-semibold tracking-tight text-zinc-900">
                {item.name}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                {item.subtitle}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default TrustedStrip;
