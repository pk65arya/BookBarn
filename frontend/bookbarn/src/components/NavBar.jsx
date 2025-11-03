import React from "react";

import {Link, useNavigate} from "react-router-dom";

const NavBar = () => {
    const navigate = useNavigate();
    const role = localStorage.getItem("role");
    const token = localStorage.getItem("token");
    const handleLogout = () => {
      localStorage.clear();
      navigate("/login");
    };

    return (  
      <nav style={StyleSheet.nav}>
        <h2>BookBarn</h2>
        <div>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/about" style={styles.link}>About</Link>
          <Link to="/register" style={styles.link}>Register</Link>
          {role === "admin" && <Link to="/add" style={styles.link}>Add Book</Link>}
          {!token?(
            <Link to="/login" style={styles.link}>Login</Link>
          ):(
            <button onClick={handleLogout} style={styles.button}>Logout</button>
          )}
        </div>
      </nav>
    );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#f8f8f8",


  },  link: {
    margin: "0 10px",
    textDecoration: "none",
    color: "#333",
    fontWeight: "bold",
  },
  button: { 
    margin: "0 10px",
    padding: "5px 10px",
    backgroundColor: "#ff4d4d",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  }
};

export default NavBar;
          