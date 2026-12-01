import Book from "./Book";

function BookList({ books, matchedBooks, hasSearched }) {
  const remainingBooks = hasSearched
    ? books.filter((book) => !matchedBooks.some((matched) => matched.id === book.id))
    : books;
  const sections = hasSearched
    ? [
        ...(matchedBooks.length > 0
          ? [{ title: "Filtered Books", books: matchedBooks }]
          : []),
        ...(remainingBooks.length > 0
          ? [{ title: "Other Books", books: remainingBooks }]
          : []),
      ]
    : [{ title: null, books }];

  return (
    <>
      {sections.map(({ title, books: sectionBooks }, index) => (
        <section
          key={title ?? "all-books"}
          className={index > 0 ? "book-list-section-spaced" : ""}
        >
          {title && <h2 className="section-title">{title}</h2>}
          <div className="book-grid">
            {sectionBooks.map((book) => (
              <Book key={book.id} bookDetails={book} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

export default BookList;
