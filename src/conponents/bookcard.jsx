function BookCard({ book }) {
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : null;

  return (
    <div className="book-card">
      {coverUrl && <img src={coverUrl} alt={book.title} />}
      <h2>{book.title}</h2>
      <p>{book.author_name ? book.author_name.join(", ") : "Unknown Author"}</p>
      <p>{book.first_publish_year || "N/A"}</p>
    </div>
  );
}

export default BookCard;
