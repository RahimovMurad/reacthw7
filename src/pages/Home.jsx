import React from "react";
import styles from "../shared/style/style.module.css";

export default function Home() {
  return (
    <div className={styles.home}>
      <img src="./IMGS/home.svg" alt="home" className={styles.homeIcon} />
      <h1 className={styles.homeMainText}>Welcome Home</h1>
      <span className={styles.homeSecondaryText}>
        Use the navigation links above to explore <br />{" "}
        <span>books and authors.</span>
      </span>
    </div>
  );
}
