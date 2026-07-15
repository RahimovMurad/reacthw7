import styles from "../shared/style/style.module.css";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className={styles.home}>
      <svg
        className={styles.homeIcon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M9.5 9.5c.5-1.5 2-2 3-1.5s1.5 1.5.5 2.5-1.5 1.5-1.5 2.5" />
        <circle cx="12" cy="16.5" r="0.75" fill="currentColor" stroke="none" />
      </svg>

      <span className={styles.notFoundCode}>404</span>

      <h1 className={styles.homeMainText}>Page not found</h1>
      <p className={styles.homeSecondaryText}>
        The page you're looking for doesn't exist or may have been moved.
      </p>

      <button className={styles.homeButton} onClick={() => navigate("/")}>
        Back Home
      </button>
    </div>
  );
}