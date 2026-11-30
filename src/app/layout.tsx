import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Bricolage_Grotesque } from "next/font/google";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
});

const body = Atkinson_Hyperlegible_Next({
  variable: "--font-body",
  subsets: ["latin"],
  // next/font no tiene métricas de respaldo para esta familia
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Zeekers — Comercio local de Ticul",
  description: "Descubre comercios locales y sus ofertas en Ticul, Yucatán.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Las variables de fuente van en <html> para que los tokens de @theme (en :root) las resuelvan
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
