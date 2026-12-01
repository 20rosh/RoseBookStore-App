import BookList from './components/BookList'
import Books from './ultis/mock-book-Data'
import { useState } from 'react'
import Header from './components/Header'
import SearchBook from './components/searchBook'

function App() {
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
          books={Books}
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
          books={Books}
          matchedBooks={matchedBooks}
          hasSearched={hasSearched}
        />
      </main>
    </>
  )
}

export default App
