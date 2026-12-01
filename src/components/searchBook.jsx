import { useState } from 'react';

function SearchBook({ books, onSearch, onClear }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchError, setShowSearchError] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      setShowSearchError(true);
      onClear();
      return;
    }

    const filteredBooks = books.filter((book) =>
      book.title.toLowerCase().includes(query)
    );

    if (filteredBooks.length === 0) {
      alert('No books found for the given search query.');
    }

    onSearch(filteredBooks);
    setShowSearchError(false);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-input"
        onChange={(event) => {
          setSearchQuery(event.target.value);
          setShowSearchError(false);
        }}
        placeholder={showSearchError ? 'Enter valid name' : 'Search books...'}
        value={searchQuery}
      />
      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  );
}

export default SearchBook;