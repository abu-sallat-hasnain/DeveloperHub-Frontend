import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between">

        <Link
          to="/"
          className="text-2xl font-bold"
        >
          Book Store
        </Link>

        <Link
          to="/create"
          className="bg-white text-blue-600 px-4 py-2 rounded"
        >
          Add Book
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;