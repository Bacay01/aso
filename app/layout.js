import { Anton, Archivo, Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";

const geist = Geist({ subsets: ["latin", "latin-ext", "vietnamese"], variable: "--font-geist" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });
const anton = Anton({ subsets: ["latin", "latin-ext", "vietnamese"], weight: "400", variable: "--font-anton" });
const archivo = Archivo({ subsets: ["latin", "latin-ext", "vietnamese"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata = {
  title: "ÀṢỌ — Everything you wear",
  description: "A full-wear store concept: clothes, shoes, watches and caps, with a fit room to build whole outfits.",
};

export const viewport = { themeColor: "#0b1d3f" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${instrument.variable} ${anton.variable} ${archivo.variable}`}>
      <body className="font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
