import type { Metadata } from "next";
import { Bodoni_Moda } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import GoogleAds from "./components/GoogleAds";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const gillius = localFont({
  variable: "--font-gillius",
  src: [
    { path: "./fonts/GilliusADFNo2-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/GilliusADFNo2-Bold.otf", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  // URL pública do site (prévia do link no WhatsApp/redes). Definida no build: SITE_URL.
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: "Anjos & Le Creuset | Ganhe uma caneca Le Creuset",
  description:
    "Nova parceria Anjos & Le Creuset: na compra de um colchão da linha Diamante ou de um sofá Anjos, você ganha uma caneca Le Creuset.",
  openGraph: {
    title: "Anjos & Le Creuset",
    description: "Para fãs de qualidade e conforto. Compre e ganhe uma caneca Le Creuset.",
    images: ["/lp/caneca.png"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${bodoni.variable} ${gillius.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <GoogleAds />
      </body>
    </html>
  );
}
