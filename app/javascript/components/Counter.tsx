import { useState } from "react"
import styles from "./Counter.module.css"

interface Props {
  initialCount?: number
  label?: string
}

export default function Counter({ initialCount = 0, label = "Count" }: Props) {
  const [count, setCount] = useState(initialCount)

  return (
    <div className={styles.counter}>
      <button className={styles.button} onClick={() => setCount((n) => n - 1)}>−</button>
      <span className={styles.count} aria-label={label}>{count}</span>
      <button className={styles.button} onClick={() => setCount((n) => n + 1)}>+</button>
    </div>
  )
}
