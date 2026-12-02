import BookList from './components/BookList'
import { useState } from 'react'
import Header from './components/Header'
import SearchBook from './components/searchBook'
import { useBooks } from './context/BooksContext'

function App() {
  const { books } = useBooks();
  const [matchedBooks, setMatchedBooks] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  function handleSearch(filteredBooks) {
    setMatchedBooks(filteredBooks);
    setHasSearched(true);
  }

  function handleClearSearch() {
    setMatchedBooks([]);
    setHasSearched(false);
  }

  return (
    <>
      <Header />
      <main className="app-shell">
        <h1 className="page-title">Book List</h1>
        <SearchBook
          books={books}
          onSearch={handleSearch}
          onClear={handleClearSearch}
        />
        {hasSearched && matchedBooks.length > 0 && (
          <div className="view-all-wrap">
            <button
              className="view-all-button"
              onClick={handleClearSearch}
            >
              View all books
            </button>
          </div>
        )}
        <BookList
          books={books}
          matchedBooks={matchedBooks}
          hasSearched={hasSearched}
        />
       
      </main>
    </>
  )
}

export default App
