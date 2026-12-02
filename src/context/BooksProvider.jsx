import { useCallback, useMemo, useState } from "react";
import Books from "../ultis/mock-book-Data";
import BooksContext from "./BooksContext";

function BooksProvider({ children }) {
  const [books, setBooks] = useState(Books);

  const addBook = useCallback((bookDetails) => {
    const newBook = {
      ...bookDetails,
      id: Math.max(0, ...books.map((book) => book.id)) + 1,
    };

    setBooks((currentBooks) => [...currentBooks, newBook]);
    return newBook;
  }, [books]);

  const value = useMemo(() => ({ books, addBook }), [books, addBook]);

  return (
    <BooksContext.Provider value={value}>
      {children}
    </BooksContext.Provider>
  );
}

export default BooksProvider;
