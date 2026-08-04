import React from "react";
import styles from "./Card.module.css";

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  tone?: "default" | "accent";
};

export function Card({ tone = "default", className, ...props }: CardProps) {
  const cls = [styles.card, tone === "accent" ? styles.accent : "", className]
    .filter(Boolean)
    .join(" ");
  return <div className={cls} {...props} />;
}