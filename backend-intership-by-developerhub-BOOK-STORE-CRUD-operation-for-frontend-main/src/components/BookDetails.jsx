import { Link } from "react-router-dom";

function BookDetails({
  book,
  deleteBook
}) {

  return (
    <div>

      <h1>{book.title}</h1>

      <p>{book.author}</p>

      <p>{book.price}</p>

      <p>{book.isbn}</p>

      <p>{book.publishDate}</p>

      <Link
        to={`/edit/${book._id}`}
      >
        Edit
      </Link>

      <button
        onClick={deleteBook}
      >
        Delete
      </button>

    </div>
  );
}

export default BookDetails;