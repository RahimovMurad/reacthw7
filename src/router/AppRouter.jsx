import React from "react";
import { Route, Routes } from "react-router-dom";
import PageLayout from "../components/PageLayout";
import Home from "../pages/Home";
import Books from "../pages/Book/Books";
import Authors from "../pages/Author/Authors";
import AuthorDetails from "../pages/Author/AuthorDetails";
import NotFound from "../pages/NotFound";
import BooksOverview from "../pages/Book/BooksOverview";
import Book from "../pages/Book/Book";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/books" element={<Books />}>
          <Route index element={<BooksOverview />} />
          <Route path="react" element={<BooksOverview />} />
          <Route path="node" element={<BooksOverview />} />
        </Route>

        <Route path="/authors" element={<Authors />}>
          <Route path=":authorId" element={<AuthorDetails />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
