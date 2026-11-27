import "./globals.css";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";

const font = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "600", "800"] });

export const metadata = { title: "MedCheck", description: "Verify drug batches on Solana, hear the result in your language." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={font.className}>
        <header>
          <Link href="/" className="brand">MedCheck</Link>
          <nav>
            <Link href="/">Verify</Link>
            <Link href="/manufacturer">Manufacturers</Link>
            <Link href="/report">Report</Link>
            <Link href="/dashboard">Dashboard</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
