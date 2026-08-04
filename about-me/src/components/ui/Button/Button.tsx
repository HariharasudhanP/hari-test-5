import React from "react";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "ghost";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  const cls = [styles.btn, variant === "primary" ? styles.primary : styles.ghost, className]
    .filter(Boolean)
    .join(" ");

  return <button className={cls} {...props} />;
}