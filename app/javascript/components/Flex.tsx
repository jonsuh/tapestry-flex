import type { ReactNode } from "react"
import styles from "./Flex.module.css"

export default function Flex({ children }: { children?: ReactNode }) {
  return <div className={styles.flex}>{children}</div>
}
