import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooks } from "../context/BooksContext";
import Header from "./Header";

function BookAdd() {
  const { addBook } = useBooks();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = formData.get("title").trim();
    const author = formData.get("author").trim();
    const publishedDate = formData.get("publishedDate");
    const pages = Number(formData.get("pages"));
    const coverimagesrc = formData.get("coverimagesrc").trim();
    const description = formData.get("description").trim();

    if (!title || !author || !publishedDate || !pages || !coverimagesrc || !description) {
      setErrorMessage("Please complete all fields with valid values.");
      return;
    }

    const newBook = addBook({
      title,
      author,
      publishedDate,
      pages,
      coverimagesrc,
      description,
    });

    navigate(`/books/${newBook.id}`);
  }

  return (
    <>
      <Header />
      <main className="book-add-page">
        <h1 className="page-title">Add a Book</h1>
        <form className="book-add-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input name="title" type="text" required />
          </label>
          <label>
            Author
            <input name="author" type="text" required />
          </label>
          <label>
            Published date
            <input name="publishedDate" type="date" required />
          </label>
          <label>
            Number of pages
            <input name="pages" type="number" min="1" step="1" required />
          </label>
          <label>
            Cover image URL
            <input name="coverimagesrc" type="url" required />
          </label>
          <label>
            Description
            <textarea name="description" rows="5" required />
          </label>
          {errorMessage && (
            <p className="book-add-error" role="alert">
              {errorMessage}
            </p>
          )}
          <button className="book-add-submit" type="submit">
            Add Book
          </button>
        </form>
      </main>
    </>
  );
}

export default BookAdd;