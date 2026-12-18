import type { ReactNode } from "react";
import styles from "./styles.module.css";

type HeadingProps = {
  children: ReactNode;
  as?: "h1" | "h2";
};

export function Heading({ children, as: Tag = "h1" }: HeadingProps) {
  return <Tag className={styles.heading}>{children}</Tag>;
}
