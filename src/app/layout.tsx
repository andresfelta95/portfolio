import type { Metadata, Viewport } from "next";
import { Chakra_Petch, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const display = Chakra_Petch({ weight: ["600", "700"], subsets: ["latin"], display: "swap", variable: "--display" });
const text = IBM_Plex_Sans({ weight: ["400", "500", "600"], subsets: ["latin"], display: "swap", variable: "--text" });

const description =
  "Electronics technologist and full-stack developer in Edmonton, Alberta. Circuit boards, firmware, web apps and games, on a pixel-art workbench above a neon city.";

export const metadata: Metadata = {
  metadataBase: new URL("https://paisbru.com"),
  title: "Andres Tangarife, electronics and software",
  description,
  openGraph: {
    title: "Andres Tangarife",
    description,
    url: "/",
    type: "website",
    images: [{ url: "/img/share.png", width: 1200, height: 630, alt: "A pixel-art workshop above a neon city at night" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0b0a18", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
