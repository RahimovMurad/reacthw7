import React from "react";
import styles from "../../shared/style/style.module.css";
import { NavLink, Outlet, useSearchParams } from "react-router-dom";
import Book from "./Book";



export default function Books() {
  const setClassName = ({ isActive }) => {
    return isActive
      ? `${styles.header_nav} ${styles.active}`
      : `${styles.header_nav}`;
  };

  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");
  return (
    <div className={styles.pageContainer}>
      <h2 className={styles.pageTitle}>Books</h2>
      <p className={styles.pageDescription}>Explore our collection of books</p>
      <div className={styles.bookPageMain}>
        <nav className={styles.bookNavBar}>
          <NavLink className={setClassName} to={"/books"} end>
            All Books
          </NavLink>
          <NavLink className={setClassName} to={"node?class=node"}>
            Node Books
          </NavLink>
          <NavLink className={setClassName} to={"react?class=react"}>
            React Books
          </NavLink>
        </nav>

        <div className={styles.queryTextContainer}>
          <span className={styles.queryTextKey}>
            Category:
            <span className={styles.queryTextValue}>{category || "None"}</span>
          </span>
        </div>

        <div className={styles.queryDescriptionContainer}>
          <span>Try changing the URL query: </span>
          <div className={styles.queryDescription}>
            <span>?category=frontend</span>
          </div>
          <span>or</span>
          <div className={styles.queryDescription}>
            <span>?category=backend</span>
          </div>
        </div>

        <Outlet/>
      </div>
    </div>
  );
}
