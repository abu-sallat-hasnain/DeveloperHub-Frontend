import { Link } from "react-router-dom";

function BookList({ books }) {

  return (
    <div className="grid md:grid-cols-3 gap-5">

      {books.map((book) => (

        <div
          key={book._id}
          className="border p-4 rounded"
        >

          <h2>{book.title}</h2>

          <p>{book.author}</p>

          <Link
            to={`/books/${book._id}`}
          >
            View
          </Link>

        </div>

      ))}

    </div>
  );
}

export default BookList;