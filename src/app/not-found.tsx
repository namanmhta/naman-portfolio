import Link from "next/link";
import editorial from "./work/_components/editorial.module.css";
import styles from "./home.module.css";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.rail}>
      <header className={editorial.hero}>
        <h1 className={editorial.heroTitle}>Page not found</h1>
        <p><Link href="/">Return home</Link> or <Link href="/#work">view selected work</Link>.</p>
      </header>
    </main>
  );
}
