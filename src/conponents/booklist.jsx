import { useEffect, useState } from "react";
import BookCard from "./bookcard";

function BooksList() {
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [noResults, setNoResults] = useState(false); 

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const query = searchTerm ? `title=${encodeURIComponent(searchTerm)}` : "title=the";
      const res = await fetch(`https://openlibrary.org/search.json?${query}&page=${page}`);
      const data = await res.json();

      if (data.docs.length === 0 && page === 1) {
        setNoResults(searchTerm ? true : false);
        setBooks([]);
        setHasMore(false);
      } else {
        setNoResults(false);
        setBooks((prev) =>
          page === 1 ? data.docs : [...prev, ...data.docs]
        );
        setHasMore(data.docs.length > 0);
      }
    } catch (err) {
      console.error("Error fetching books:", err);
      setHasMore(false);
    }
    setLoading(false);
  };

  
  useEffect(() => {
    fetchBooks();
   
  }, [page, searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1); 
    fetchBooks();
  };

  const handleClearSearch = () => {
    setSearchTerm("");
    setPage(1);
    setBooks([]);
    setHasMore(true);
  };

  return (
    <div>
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search books..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">Search</button>
        {searchTerm && (
          <button type="button" onClick={handleClearSearch}>
            Clear
          </button>
        )}
      </form>

      <div className="books-grid">
        {books.map((book, idx) => (
          <BookCard key={idx} book={book} />
        ))}
      </div>

      {hasMore && !loading && books.length > 0 && (
        <div className="load-more">
          <button onClick={() => setPage((prev) => prev + 1)}>Load More</button>
        </div>
      )}

      {loading && <p className="loading">Loading...</p>}

      {noResults && <p className="not-found">Book not available.</p>}
    </div>
  );
}

export default BooksList;
