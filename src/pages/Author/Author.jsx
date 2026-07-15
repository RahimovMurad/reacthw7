import React from "react";
import styles from "../../shared/style/style.module.css";
import { Link, useNavigate } from "react-router-dom";

export default function Author({ author }) {
  return (
    <section className={styles.authorContainer}>
      <img src={author.image} alt="author" className={styles.authorProfile} />
      <div className={styles.authorDetailsContainer}>
        <h2 className={styles.authorName}>{author.name}</h2>
        <span className={styles.pageDescription}>{author.job}</span>
      </div>
    </section>
  );
}
