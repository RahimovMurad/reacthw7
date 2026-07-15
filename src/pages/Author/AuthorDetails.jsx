import React, { useEffect } from "react";
import { NavLink, useParams, useSearchParams } from "react-router-dom";
import styles from "../../shared/style/style.module.css";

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
    description:
      "Alex Banks is a web development educator and author focused on modern JavaScript technologies. He has written books and created learning resources that help developers understand React, Node.js, and full-stack application development.",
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
    description:
      "Zac Gordon is a JavaScript educator who specializes in making complex web development concepts easier to understand. He creates programming courses and educational materials focused on JavaScript, React, WordPress, and modern frontend development.",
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
    description:
      "Mario Casciaro is a software engineer specializing in backend development with Node.js. He focuses on designing scalable, maintainable server-side applications and sharing knowledge about advanced JavaScript architectures.",
    knownFor:
      "Author of Node.js Design Patterns. Known for Node.js architecture, backend development, and scalable JavaScript applications.",
  },
];

export default function AuthorDetails() {
  const { authorId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const author = authors.find((author) => {
    return author.id === Number(authorId);
  });

  useEffect(() => {
    if (!searchParams.get("tab")) {
      setSearchParams({
        tab: "about",
      });
    }
  }, []);

  const activeTab =
    searchParams.get("tab") ||
    setSearchParams({
      tab: "about",
    });

  if (!author) {
    return;
  }
  return (
    <section className={styles.authorDetails}>
      <h2 className={styles.pageTitle}>Author ID: {authorId}</h2>

      <div className={styles.authorControlButtonsContainer}>
        <NavLink
          className={
            activeTab === "about"
              ? `${styles.header_nav} ${styles.active}`
              : `${styles.header_nav}`
          }
          to={`/authors/${authorId}?tab=about`}
        >
          About
        </NavLink>
        <NavLink
          className={
            activeTab === "books"
              ? `${styles.header_nav} ${styles.active}`
              : `${styles.header_nav}`
          }
          to={`/authors/${authorId}?tab=books`}
        >
          Books
        </NavLink>
      </div>

      <div className={styles.authorMainDetailsContainer}>
        <img
          src={author.image}
          alt="author Profile"
          className={styles.authorImage}
        />
        <div className={styles.authorMainDetails}>
          <h2 className={styles.authorName}>{author.name}</h2>
          <span className={styles.pageDescription}>{author.description}</span>
        </div>
      </div>

      <div className={styles.authorSubDetailsContainer}>
        <div className={styles.authorSubDetail}>
          <div className={styles.authorSubDetailImageContainer}>
            <img src="/IMGS/calendar.svg" alt="calendar" />
            <span className={styles.imageDesc}>Born</span>
          </div>
          <span className={styles.AuthorDetailValue}>{author.birthYear}</span>
        </div>

        <div className={styles.authorSubDetail}>
          <div className={styles.authorSubDetailImageContainer}>
            <img src="/IMGS/tag.svg" alt="tag" />
            <span className={styles.imageDesc}>Nationality</span>
          </div>
          <span className={styles.AuthorDetailValue}>{author.nationality}</span>
        </div>

        <div className={styles.authorSubDetail}>
          <div className={styles.authorSubDetailImageContainer}>
            <img src="/IMGS/profile.svg" alt="profile" />
            <span className={styles.imageDesc}>Website</span>
          </div>
          <span className={styles.AuthorDetailValue}>{author.website}</span>
        </div>
        <div className={styles.authorSubDetail}>
          <div className={styles.authorSubDetailImageContainer}>
            <img src="/IMGS/tag.svg" alt="tag" />
            <span className={styles.imageDesc}>Known For</span>
          </div>
          <span className={styles.AuthorDetailValue}>{author.knownFor}</span>
        </div>
      </div>

      <h4>Showing {activeTab} tab</h4>
    </section>
  );
}
