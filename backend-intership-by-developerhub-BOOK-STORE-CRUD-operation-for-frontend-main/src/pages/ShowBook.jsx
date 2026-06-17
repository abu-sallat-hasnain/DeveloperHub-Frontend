import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import api from "../services/api";
import BookDetails from "../components/BookDetails";

function ShowBook() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [book, setBook] = useState(null);

  useEffect(() => {
    getBook();
  }, []);

  const getBook = async () => {

    const response = await api.get(`/books/${id}`);

    setBook(response.data);
  };

  const deleteBook = async () => {

    await api.delete(`/books/${id}`);

    navigate("/");
  };

  if (!book) {
    return <h1>Loading...</h1>;
  }

  return (
    <BookDetails
      book={book}
      deleteBook={deleteBook}
    />
  );
}

export default ShowBook;