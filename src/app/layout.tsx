import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";
import "../styles/globals.css";
import styles from "./shell.module.css";
import InterfaceFeedback from "./interface-feedback";
import Radio from "./radio";
import SiteNavigation from "./site-navigation";
import SmoothScroll from "./smooth-scroll";
import ViewportEdgeBlur from "./viewport-edge-blur";

export const metadata: Metadata = {
  title: "Naman Mehta · Product Designer & Design Engineer",
  description: "Naman Mehta is a Product Designer & Design Engineer who designs AI-enabled products and turns complex workflows into usable interfaces.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className={styles.shell}>
        <SmoothScroll />
        <a className={styles.skip} href="#main-content">Skip to content</a>
        <SiteNavigation />
        {children}
        <ViewportEdgeBlur />
        <Radio />
        <InterfaceFeedback />
      </body>
    </html>
  );
}
