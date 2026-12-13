import editorial from "../styles/editorial.module.css";
import styles from "./shell.module.css";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <div className={`${editorial.container} ${editorial.grid}`}>
        <div className={styles.identity}>
          <h1 className={editorial.display}>Naman Mehta</h1>
          <p className={styles.positioning}>Product Designer &amp; Design Engineer</p>
        </div>
      </div>
    </main>
  );
}
