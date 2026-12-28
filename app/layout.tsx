import type { Metadata } from "next";
import { Barlow, Poppins } from "next/font/google";
import "./globals.css";
import { PublicShell } from "@/components/PublicShell";

const display = Barlow({ variable: "--font-display", subsets: ["latin"], weight: ["600", "700"] });
const body = Poppins({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "MKCA - Magical Knight Chess Academy",
  description:
    "Magical Knight Chess Academy (MKCA) — chess coaching, tournaments, and rated players in Kilinochchi, Northern Province.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`scroll-smooth ${display.variable} ${body.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body
        className="bg-chess-950 text-chess-100 font-sans antialiased overflow-x-clip selection:bg-chess-accent selection:text-chess-950"
        suppressHydrationWarning
      >
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
