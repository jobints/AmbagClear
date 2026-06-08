import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AmbagClear",
  description: "A Stellar testnet expense settlement tracker with public proof links."
};

const navItems = [
  ["Home", "/"],
  ["Group", "/group"],
  ["Expenses", "/expenses"],
  ["Balances", "/balances"],
  ["Settle", "/settle"],
  ["Ledger", "/ledger"]
];

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-paper text-ink antialiased`}>
        <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="text-xl font-black tracking-normal text-marine">
              AmbagClear
            </Link>
            <nav className="flex gap-1 overflow-x-auto pb-1 sm:pb-0">
              {navItems.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold text-ink/70 transition hover:bg-mint hover:text-ink"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
