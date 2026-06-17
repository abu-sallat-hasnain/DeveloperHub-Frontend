import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import api from "../services/api";
import BookForm from "../components/BookForm";

function UpdateBook() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
    isbn: "",
    publishDate: "",
  });

  useEffect(() => {
    getBook();
  }, []);

  const getBook = async () => {

    const response = await api.get(`/books/${id}`);

    setFormData(response.data);
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    await api.put(
      `/books/${id}`,
      formData
    );

    navigate(`/books/${id}`);
  };

  return (
    <div className="max-w-xl mx-auto mt-10">

      <BookForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        buttonText="Update Book"
      />

    </div>
  );
}

export default UpdateBook;