import React, { useEffect, useState } from "react";

import API  from "../services/API";

const Home = () => {
  const [books,setBooks]= useState([]);
  const [page,setPage]= useState(1);
  const [total,setTotal]= useState(0);
  const [genre,setGenre]= useState("");
  const [author,setAuthor]= useState("");
  const role=localStorage.getItem("role");


  useEffect(()=>{
    fetchBooks();
  },[page,genre,author]);

  const fetchBooks= async()=>{

    const response= await API.getBooks({page,genre,author});
    setBooks(response.books);
    setTotal(response.total);
  }

  const handleDelete= async(bookId)=>{
    await API.deleteBook(bookId);
    fetchBooks();
  } 
  return (
    <div>
      <h1>Book List</h1>
      <div> 
        <label>Genre:</label>
        <input type="text" value={genre} onChange={(e)=>setGenre(e.target.value)}/>
        <label>Author:</label>
        <input type="text" value={author} onChange={(e)=>setAuthor(e.target.value)}/>
        <button onClick={()=>{setPage(1);fetchBooks();}}>Filter</button>

      </div>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>



            <th>Genre</th>
            <th>Actions</th>
          </tr> 
        </thead>
        <tbody>
          {books.map((book)=>(
            <tr key={book.id}>  


              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.genre}</td> 
              <td>
                <button onClick={()=>{window.location=`/books/${book.id}`;}}>View</button>
                {role==="admin" && (
                  <>
                    <button onClick={()=>{window.location=`/books/edit/${book.id}`;}}>Edit</button>
                    <button onClick={()=>handleDelete(book.id)}>Delete</button>
                  </>
                )}  
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div> 
        <button disabled={page<=1} onClick={()=>setPage(page-1)}>Previous</button>
        <span> Page {page} </span>
        <button disabled={page*10>=total} onClick={()=>setPage(page+1)}>Next</button>
      </div>
    </div>
  );
}
export default Home;