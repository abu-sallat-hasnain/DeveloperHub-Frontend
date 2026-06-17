import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import BookForm from "../components/BookForm";

function CreateBook() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
    isbn: "",
    publishDate: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    await api.post("/books", formData);

    navigate("/");
  };

  return (
    <div className="max-w-xl mx-auto mt-10">

      <BookForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        buttonText="Create Book"
      />

    </div>
  );
}

export default CreateBook;