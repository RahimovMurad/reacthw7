import React from "react";
import styles from "../shared/style/style.module.css";
import { NavLink } from "react-router-dom";

export default function Header() {
  const setClassName = ({ isActive }) => {
    return isActive
      ? `${styles.header_nav} ${styles.active}`
      : `${styles.header_nav}`;
  };

  return (
    <div className={styles.header}>
      <div className={styles.headerIconContainer}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="3em"
          height="3em"
          viewBox="0 0 512 512"
        >
          <path d="M0 0h512v512H0z" fill="none" />
          <path
            fill="none"
            stroke="#111827"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="40"
            d="M256 160c16-63.16 76.43-95.41 208-96a15.94 15.94 0 0 1 16 16v288a16 16 0 0 1-16 16c-128 0-177.45 25.81-208 64c-30.37-38-80-64-208-64c-9.88 0-16-8.05-16-17.93V80a15.94 15.94 0 0 1 16-16c131.57.59 192 32.84 208 96m0 0v288"
          />
        </svg>
        <h2 className={styles.headerText}>My Library</h2>
      </div>

      <nav className={styles.headerNavigation}>
        <NavLink className={setClassName} to="/">
          Home
        </NavLink>
        <NavLink className={setClassName} to="/books">
          Books
        </NavLink>
        <NavLink className={setClassName} to="/authors">
          Authors
        </NavLink>
      </nav>
    </div>
  );
}
