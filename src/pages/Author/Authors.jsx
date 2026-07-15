import React from "react";
import styles from "../../shared/style/style.module.css";
import Author from "./Author";
import { Link, Outlet } from "react-router-dom";

const authors = [
  {
    id: 1,
    name: "Alex Banks",
    birthYear: 1970,
    nationality: "American",
    job: "Software Developer, Author, and Web Development Educator",
    website: "https://www.alexbanks.dev",
    image:
      "https://media.licdn.com/dms/image/v2/D4E03AQGILuDJYHG7mw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1718241107979?e=2147483647&v=beta&t=8Vab1vd8lwIcu_3GunV0ee4ezenSZuAZAPA1zr_M4RA",
    knownFor:
      "Author of Learning React. Known for teaching React, JavaScript, Node.js, and modern web development practices.",
  },
  {
    id: 2,
    name: "Zac Gordon",
    birthYear: 1984,
    nationality: "American",
    job: "JavaScript Instructor, Author, and Online Course Creator",
    website: "https://www.zacgordon.com",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/43/ZACHARY_GORDON_HEADSHOT_%28cropped%29.jpg",
    knownFor:
      "Known for React Explained and educational courses about JavaScript, React, WordPress, and web development.",
  },
  {
    id: 3,
    name: "Mario Casciaro",
    birthYear: 1983,
    nationality: "Italian",
    job: "Software Engineer, Backend Developer, and Author",
    website: "https://www.mariocasciaro.me",
    image:
      "https://media.licdn.com/dms/image/v2/D4E03AQGwG8uWwwXLow/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1722526661988?e=2147483647&v=beta&t=r8F7mAkhLijW8OJ-fe9SmD5S5fhNGVRLFCpfdUFYtmg",
    knownFor:
      "Author of Node.js Design Patterns. Known for Node.js architecture, backend development, and scalable JavaScript applications.",
  },
];

export default function Authors() {
  return (
    <section
      className={`${styles.pageContainer} ${styles.authorsPageContainer}`}
    >
      <section className={styles.authorList}>
        <h2 className={styles.pageTitle}>Authors</h2>
        <p className={styles.pageDescription}>
          Browse our authors. Select an author to view details.
        </p>
        <div className={styles.authorsPageMainContent}>
          {authors.map((author) => {
            return (
              <Link to={`${author.id}`} style={{ textDecoration: "none" }}>
                <Author key={author.id} author={author} />
              </Link>
            );
          })}
        </div>
      </section>

      <div className={styles.authorDetails}>
        <Outlet />
      </div>
    </section>
  );
}
