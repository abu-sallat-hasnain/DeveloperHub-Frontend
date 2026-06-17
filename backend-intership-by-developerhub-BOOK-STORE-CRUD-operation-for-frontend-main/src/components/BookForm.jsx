function BookForm({
  formData,
  handleChange,
  handleSubmit,
  buttonText
}) {

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >

      <input
        type="text"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Title"
        className="border p-2 w-full"
      />

      <input
        type="text"
        name="author"
        value={formData.author}
        onChange={handleChange}
        placeholder="Author"
        className="border p-2 w-full"
      />

      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
        className="border p-2 w-full"
      />

      <input
        type="text"
        name="isbn"
        value={formData.isbn}
        onChange={handleChange}
        placeholder="ISBN"
        className="border p-2 w-full"
      />

      <input
        type="date"
        name="publishDate"
        value={formData.publishDate}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {buttonText}
      </button>

    </form>
  );
}

export default BookForm;