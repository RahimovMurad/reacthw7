import React from "react";
import styles from "../../shared/style/style.module.css";
import { Outlet, useSearchParams } from "react-router-dom";
import Book from "./Book";

const defaultBooks = [
  {
    id: 1,
    title: "Learning React",
    author: "Alex Banks",
    genre: "Technology",
    classification: "react",
    releaseYear: "2023",
  },
  {
    id: 2,
    title: "React Explained",
    author: "Zac Gordon",
    genre: "Technology",
    classification: "react",
    releaseYear: "2021",
  },
  {
    id: 3,
    title: "Node.js Design Patterns",
    author: "Mario Casciaro",
    genre: "Programming",
    classification: "node",
    releaseYear: "2022",
  },
];
export default function BooksOverview() {
  const [searchParams] = useSearchParams();
  const classification = searchParams.get("class");
  let booksToDisplay;
  if (!classification) {
    booksToDisplay = defaultBooks;
  } else if (classification === "react") {
    booksToDisplay = defaultBooks.filter((b) => b.classification === "react");
  } else if (classification === "node") {
    booksToDisplay = defaultBooks.filter((b) => b.classification === "node");
  }
  console.log(booksToDisplay);

  return (
    <section className={styles.bookList}>
      {booksToDisplay.map((book) => (
        <Book key={book.id} book={book} />
      ))}
    </section>
  );
}
