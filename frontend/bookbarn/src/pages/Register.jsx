import React from "react";

import API from "../services/API";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState(""); 
    const [role, setRole] = useState("user");
  const navigate = useNavigate();

  const handleRegister = async () => {
      try {
        const {data}=await API.post("/auth/register",{username,password,role});
        if(data.success){
          alert("Registration successful! Please login.");
          navigate("/login");
        }else{
          alert("Registration failed: " + data.message);
        }
      } catch (error) {
        
        alert("An error occurred during registration.");
      }
  };   
  
  return (
    <div>
      <h1>Register</h1>
                {role === "admin" && (
      <div>
        <label>Role:</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>   
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    )}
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
      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Register;



