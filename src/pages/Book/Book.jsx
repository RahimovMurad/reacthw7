import React from "react";
import styles from "../../shared/style/style.module.css";

export default function Book({ book }) {
  return (
    <section className={styles.bookContainer}>

      <div className={styles.imgWrapper}>
        <img
          src={`/IMGS/${book.classification}.svg`}
          className={styles.imgGlow}
          aria-hidden="true"
          alt={book.classification}
        />
        <img
          src={`/IMGS/${book.classification}.svg`}
          alt={book.classification}
        />
      </div>
      
      <div className={styles.bookTitleNDescContainer}>
        <h2 className={styles.bookTitle}>{book.title}</h2>
        <div className={styles.bookDescContainer}>
          <div className={styles.bookDesc}>
            <img src="/IMGS/tag.svg" alt="tag" />
            <span className={styles.bookDescKey}>Genre: </span>
            <span className={styles.bookDescValue}>{book.genre} </span>
          </div>
          <div className={styles.bookDesc}>
            <img src="/IMGS/calendar.svg" alt="tag" />
            <span className={styles.bookDescKey}>Release: </span>
            <span className={styles.bookDescValue}>{book.releaseYear} </span>
          </div>
          <div className={styles.bookDesc}>
            <img src="/IMGS/profile.svg" alt="tag" />
            <span className={styles.bookDescKey}>Author: </span>
            <span className={styles.bookDescValue}>{book.author} </span>
          </div>
        </div>
      </div>
    </section>
  );
}
