import { Card } from "../../components/ui/Card/Card";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer id="contact" className={styles.wrap} aria-label="Footer">
      <div className={styles.container}>
        <Card className={styles.card}>
          <div className={styles.left}>
            <p className={styles.title}>Contact</p>
            <p className={styles.body}>
              Want to collaborate? Send a note and I’ll reply with next steps.
            </p>
          </div>

          <div className={styles.right}>
            <a className={styles.link} href="mailto:you@example.com">
              you@example.com
            </a>
            <span className={styles.meta}>Based anywhere · Remote-friendly</span>
          </div>
        </Card>

        <p className={styles.legal}>
          © {new Date().getFullYear()} Your Name · Built with React + tokens
        </p>
      </div>
    </footer>
  );
}