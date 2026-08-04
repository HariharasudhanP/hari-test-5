import { Card } from "../../components/ui/Card/Card";
import { Button } from "../../components/ui/Button/Button";
import styles from "./ProjectsSection.module.css";

type Project = {
  name: string;
  description: string;
  stack: string[];
  highlight: string;
};

const projects: Project[] = [
  {
    name: "Token-driven UI Kit",
    description:
      "A small component set built to prevent off-brand UI drift: buttons, cards, tags, focus rings, and spacing discipline.",
    stack: ["TypeScript", "CSS tokens", "RTL"],
    highlight: "Token-first styling + accessible focus"
  },
  {
    name: "Docs that ship",
    description:
      "A documentation page template tuned for scanning: typography scale, measured line-length, and strong section signposting.",
    stack: ["React", "MDX", "Search"],
    highlight: "Typographic hierarchy with a “quiet” layout"
  },
  {
    name: "Perf budget dashboard",
    description:
      "A tiny front-end dashboard concept to keep bundle size honest and regressions visible during development.",
    stack: ["Vite", "Charts", "CI"],
    highlight: "Makes performance a first-class UI affordance"
  }
];

export function ProjectsSection() {
  const hasProjects = projects.length > 0;

  return (
    <section
      id="projects"
      className={styles.wrap}
      aria-labelledby="projects-title"
    >
      <header className={styles.header}>
        <h2 className={styles.title} id="projects-title">
          Projects
        </h2>
        <p className={styles.subtitle}>
          A few representative builds. (Swap these for your real work.)
        </p>
      </header>

      {!hasProjects ? (
        <Card className={styles.emptyCard}>
          <p className={styles.emptyTitle}>No projects yet</p>
          <p className={styles.emptyBody}>
            Add a few entries to <code className={styles.code}>projects</code> to
            showcase what you’ve shipped.
          </p>
        </Card>
      ) : (
        <div className={styles.grid}>
          {projects.map((p) => (
            <Card key={p.name} className={styles.projectCard}>
              <div className={styles.projectTop}>
                <h3 className={styles.projectTitle}>{p.name}</h3>
                <p className={styles.projectHighlight}>{p.highlight}</p>
              </div>

              <p className={styles.projectDesc}>{p.description}</p>

              <ul className={styles.stack} aria-label={`${p.name} stack`}>
                {p.stack.map((s) => (
                  <li key={s} className={styles.stackItem}>
                    {s}
                  </li>
                ))}
              </ul>

              <div className={styles.projectActions}>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => window.alert(`Demo link placeholder for: ${p.name}`)}
                >
                  Demo
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => window.alert(`Source link placeholder for: ${p.name}`)}
                >
                  Source
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}