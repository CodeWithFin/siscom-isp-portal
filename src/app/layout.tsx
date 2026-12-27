import type { Metadata } from "next";
import {
  Barlow,
  Chivo_Mono,
  Inter,
  Inter_Tight,
  JetBrains_Mono,
  Poppins,
} from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";
import "./isp.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["500", "600", "700"],
});

const display = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

/** Closest open alternative to Starlink's NeoDIN (DIN-family neo-grotesque). */
const hero = Barlow({
  subsets: ["latin"],
  variable: "--font-hero",
  weight: ["400", "500", "600", "700", "800"],
});

const chivo = Chivo_Mono({
  subsets: ["latin"],
  variable: "--font-tech",
  weight: ["400"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Siscom ISP Growth — Infrastructure, ISPHub Billing & Working Capital",
  description:
    "Grow your ISP network. Finance infrastructure, run billing on ISPHub, collect through Cashia, and unlock working capital from KES 100,000 to KES 10 million.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/brand/siscom-favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/brand/siscom-favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${display.variable} ${hero.variable} ${chivo.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-navy-mid text-ink">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
