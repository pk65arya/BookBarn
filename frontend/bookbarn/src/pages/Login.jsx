import React  from "react";

import API from "../services/API";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const {data}=await API.post("/auth/login",{username,password});
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      alert("Login successful!");
      navigate("/");
    } catch (error) {
      setError("Invalid username or password.");
    } 
  };

  return (  
    <div>
      <h1>Login</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}  
      <div>
        <label>Username:</label>
        <input  

          type="text" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div>
        <label>Password:</label>
        <input

          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;