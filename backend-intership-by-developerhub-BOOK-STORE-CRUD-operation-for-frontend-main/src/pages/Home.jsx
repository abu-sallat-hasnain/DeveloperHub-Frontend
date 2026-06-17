import { useEffect, useState } from "react";
import api from "../services/api";
import BookList from "../components/BookList";
import Navbar from "../components/Navbar";

function Home() {

  const [books, setBooks] = useState([]);

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = async () => {

    const response = await api.get("/books");

    setBooks(response.data);
  };

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-5">

        <h1 className="text-3xl font-bold mb-5">
          All Books
        </h1>

        <BookList books={books} />

      </div>
    </>
  );
}

export default Home;