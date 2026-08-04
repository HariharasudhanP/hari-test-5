import { Button } from "../../components/ui/Button/Button";
import { Card } from "../../components/ui/Card/Card";
import styles from "./AboutHeader.module.css";

export function AboutHeader() {
  return (
    <section id="top" className={styles.wrap} aria-labelledby="about-title">
      <Card tone="accent" className={styles.card}>
        <div className={styles.header}>
          <div className={styles.titleBlock}>
            <p className={styles.eyebrow}>Bio</p>
            <h1 className={styles.title} id="about-title">
              I build calm, fast interfaces—then obsess over the details.
            </h1>
          </div>

          <div className={styles.signature} aria-hidden="true">
            <span className={styles.sigLine} />
            <span className={styles.sigText}>handmade on the web</span>
          </div>
        </div>

        <div className={styles.body}>
          <p className={styles.lede}>
            I’m a frontend engineer who likes sturdy design systems, good typography,
            and shipping things that feel obvious in use. I keep components small,
            state predictable, and accessibility non-negotiable.
          </p>

          <div className={styles.actions}>
            <a href="#projects" className={styles.actionLink}>
              <Button type="button" variant="primary">
                See projects
              </Button>
            </a>
            <a href="#contact" className={styles.actionLink}>
              <Button type="button" variant="ghost">
                Contact
              </Button>
            </a>
          </div>
        </div>
      </Card>
    </section>
  );
}