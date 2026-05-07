import FlexData from "@components/FlexData"
import styles from "./CSSModules.module.css"

export function FlexDataCSSModules() {
  return (
    <FlexData
      direction="column"
      gap={1}
      responsive={{
        sm: {
          direction: "row",
          justify: "center",
          gap: 3,
        },
      }}
      className={styles["custom-class"]}
    >
      <div>Item A</div>
      <div>Item B</div>
      <div>Item C</div>
    </FlexData>
  )
}
