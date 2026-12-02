import { createContext, useContext } from "react";

const BooksContext = createContext(null);

// oxlint-disable-next-line react/only-export-components
export function useBooks() {
  const context = useContext(BooksContext);
  if (!context) {
    throw new Error("useBooks must be used within a BooksProvider");
  }
  return context;
}

export default BooksContext;
