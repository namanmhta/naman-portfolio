import type { Metadata } from "next";
import Link from "next/link";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import editorial from "../styles/editorial.module.css";
import "../styles/globals.css";
import styles from "./shell.module.css";

export const metadata: Metadata = {
  title: "Naman Mehta · Product Designer & Design Engineer",
  description: "Professional portfolio of Naman Mehta, Product Designer & Design Engineer.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className={styles.shell}>
        <a className={styles.skip} href="#main-content">Skip to content</a>
        <header className={`${editorial.container} ${editorial.ruleBelow} ${styles.header}`}>
          <nav aria-label="Primary">
            <Link className={styles.home} href="/" aria-current="page">Home</Link>
          </nav>
        </header>
        {children}
        <footer className={`${editorial.container} ${editorial.ruleAbove} ${editorial.meta} ${styles.footer}`}>
          namanmehta.me
        </footer>
      </body>
    </html>
  );
}
