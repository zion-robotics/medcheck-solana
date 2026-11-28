import "./globals.css";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";

const font = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "600", "800"] });

export const metadata = {
  title: "MedCheck — Know what’s in your medicine",
  description: "Verify medicine batches against on-chain records. Clear, spoken results to help keep every patient safer.",
  applicationName: "MedCheck",
  keywords: ["medicine safety", "batch verification", "counterfeit medicine", "Solana"],
};

const links = [
  { href: "/", label: "Verify" },
  { href: "/manufacturer", label: "Manufacturers" },
  { href: "/report", label: "Report" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={font.className}>
        <header className="site-header">
          <Link href="/" className="brand" aria-label="MedCheck home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none"><path d="M16 3.5 26 7v7.7c0 6.2-4.2 11.1-10 13.8-5.8-2.7-10-7.6-10-13.8V7l10-3.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="m10.5 15.7 3.6 3.6 7.6-7.6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <span>medcheck<span className="brand-dot">.</span></span>
          </Link>
          <nav aria-label="Main navigation">
            {links.map(({ href, label }) => <Link key={href} href={href} aria-current={undefined}>{label}</Link>)}
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="footer-inner">
            <div className="footer-brand-block">
              <Link href="/" className="brand" aria-label="MedCheck home">
                <span className="brand-mark" aria-hidden="true">
                  <svg viewBox="0 0 32 32" fill="none"><path d="M16 3.5 26 7v7.7c0 6.2-4.2 11.1-10 13.8-5.8-2.7-10-7.6-10-13.8V7l10-3.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="m10.5 15.7 3.6 3.6 7.6-7.6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <span>medcheck<span className="brand-dot">.</span></span>
              </Link>
              <p>Helping people make safer, more informed choices about the medicines they rely on.</p>
            </div>
            <div className="footer-links">
              <span className="footer-label">Explore</span>
              {links.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
            </div>
            <div className="footer-note">
              <span className="footer-label">Better medicine safety</span>
              <p>Check the batch. Know the status. Share a concern.</p>
              <Link className="footer-cta" href="/">Verify a batch <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} MedCheck</span><span>Clear answers for healthier communities.</span></div>
        </footer>
      </body>
    </html>
  );
}
