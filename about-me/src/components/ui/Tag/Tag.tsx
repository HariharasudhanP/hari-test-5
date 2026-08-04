import React from "react";
import styles from "./Tag.module.css";

export type TagProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "accent";
};

export function Tag({ tone = "neutral", className, ...props }: TagProps) {
  const cls = [styles.tag, tone === "accent" ? styles.accent : styles.neutral, className]
    .filter(Boolean)
    .join(" ");
  return <span className={cls} {...props} />;
}