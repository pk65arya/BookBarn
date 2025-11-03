import React from "react";

import API from "../services/API";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const AddEditBook = () => {
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(window.location.search);
  const bookId = queryParams.get("id");

  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    publishedYear: "",
    price: "",
    description: ""
  });

  useEffect(() => { 
    if (bookId) {
      fetchBookDetails(bookId);
    }
  }, [bookId]);
  const fetchBookDetails = async () => {
    const res=await API.get(`/books?page=1&limit=1000`);
    const found=res.data.books.find(b=>b._id===parseInt(bookId));
    if(found){
      setForm({
        title: found.title,
        author: found.author,
        genre: found.genre,
        publishedYear: found.publishedYear,
        price: found.price,
        description: found.description
      });
    }
  };

  const handleSubmit = async () => {
    try {
      if (bookId) { 
        await API.put(`/books/${bookId}`, form);
        alert("Book updated successfully!");
      } else {
        await API.post("/books", form);
        alert("Book added successfully!");
      } 
      navigate("/");
    } catch (error) {
      alert("An error occurred while saving the book.");
    } 
  };

  return (

    <div>
      <h1>{bookId ? "Edit Book" : "Add Book"}</h1>
      <div>
        <label>Title:</label>
        <input  

          type="text"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
      </div>
      <div>
        <label>Author:</label>
        <input
          type="text" 
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />  
      </div>
      <div>
        <label>Genre:</label>
        <input  
          type="text"
          value={form.genre}
          onChange={(e) => setForm({ ...form, genre: e.target.value })} 
        />
      </div>  
      <div>
        <label>Published Year:</label>
        <input  

          type="number"
          value={form.publishedYear}
          onChange={(e) => setForm({ ...form, publishedYear: e.target.value })} 
        />
      </div>
      <div>
        <label>Price:</label>
        <input
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
      </div>
      <div>
        <label>Description:</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>
      <button onClick={handleSubmit}>{bookId ? "Update Book" : "Add Book"}</button>
    </div>
  );
}

export default AddEditBook;
