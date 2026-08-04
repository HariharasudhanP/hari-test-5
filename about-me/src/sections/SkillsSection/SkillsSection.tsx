import { Card } from "../../components/ui/Card/Card";
import { Tag } from "../../components/ui/Tag/Tag";
import styles from "./SkillsSection.module.css";

const skills = [
  { label: "React + TypeScript", tone: "accent" as const },
  { label: "Accessibility (WCAG-first)", tone: "neutral" as const },
  { label: "Component testing (RTL + Vitest)", tone: "neutral" as const },
  { label: "CSS architecture + tokens", tone: "accent" as const },
  { label: "Performance budgets", tone: "neutral" as const },
  { label: "Design handoff → UI polish", tone: "neutral" as const }
];

export function SkillsSection() {
  return (
    <section id="skills" className={styles.wrap} aria-labelledby="skills-title">
      <Card className={styles.card}>
        <header className={styles.header}>
          <h2 className={styles.title} id="skills-title">
            Skills
          </h2>
          <p className={styles.subtitle}>
            The tools I reach for when a UI needs to feel intentional.
          </p>
        </header>

        <div className={styles.tags} role="list">
          {skills.map((s) => (
            <Tag key={s.label} tone={s.tone} role="listitem">
              <span className={styles.dot} aria-hidden="true" />
              {s.label}
            </Tag>
          ))}
        </div>
      </Card>
    </section>
  );
}