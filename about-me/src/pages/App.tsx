import { AboutHeader } from "../sections/AboutHeader/AboutHeader";
import { SkillsSection } from "../sections/SkillsSection/SkillsSection";
import { ProjectsSection } from "../sections/ProjectsSection/ProjectsSection";
import { Footer } from "../sections/Footer/Footer";
import styles from "./App.module.css";

export function App() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#content">
        Skip to content
      </a>

      <header className={styles.chrome}>
        <nav className={styles.nav} aria-label="Primary">
          <a className={styles.brand} href="#top">
            <span className={styles.brandMark} aria-hidden="true">
              ⟡
            </span>
            <span className={styles.brandText}>About</span>
          </a>

          <div className={styles.navLinks}>
            <a className={styles.navLink} href="#skills">
              Skills
            </a>
            <a className={styles.navLink} href="#projects">
              Projects
            </a>
            <a className={styles.navLink} href="#contact">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main id="content" className={styles.main}>
        <div className={styles.container}>
          <AboutHeader />

          <div className={styles.sections}>
            <SkillsSection />
            <ProjectsSection />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}