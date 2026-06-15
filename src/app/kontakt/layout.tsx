import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt — OPG Pavlović Cvijeće Zagreb",
  description:
    "Pronađite nas na Racka ulici 6 u Zagrebu ili nas nazovite na 092 204 1432. Radimo pon–pet 8–18, sub 8–15.",
};

export default function KontaktLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
