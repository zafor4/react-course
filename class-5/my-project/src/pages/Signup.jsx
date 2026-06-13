import React from 'react'
import { useState } from 'react';



const Signup = () => {
  const [name, setName] = useState("");
 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");
 const [confirmPassword, setConfirmPassword] = useState("");
 const [error, setError] = useState("");

 const handleSignup = (e) => {
   e.preventDefault();

   setError("");

   if (name === "") {
     setError("Name required");
     return;
   }

   if (email === "") {
     setError("Email required");
     return;
   }

   if (!email.includes("@")) {
     setError("Invalid email");
     return;
   }

   if (password.length < 8) {
     setError("Password must be at least 8 characters");
     return;
   }

   if (!/[A-Z]/.test(password)) {
     setError("Need one uppercase letter");
     return;
   }

   if (!/[a-z]/.test(password)) {
     setError("Need one lowercase letter");
     return;
   }

   if (!/[0-9]/.test(password)) {
     setError("Need one number");
     return;
   }

   if (!/[!@#$%^&*]/.test(password)) {
     setError("Need one special character");
     return;
   }

   if (confirmPassword !== password) {
     setError("Passwords do not match");
     return;
   }

   alert("Signup Successful");
 };

 return (
   <form onSubmit={handleSignup}>
     <input
       type="text"
       placeholder="Name"
       value={name}
       onChange={(e) => setName(e.target.value)}
     />

     <input
       type="email"
       placeholder="Email"
       value={email}
       onChange={(e) => setEmail(e.target.value)}
     />

     <input
       type="password"
       placeholder="Password"
       value={password}
       onChange={(e) => setPassword(e.target.value)}
     />

     <input
       type="password"
       placeholder="Confirm Password"
       value={confirmPassword}
       onChange={(e) => setConfirmPassword(e.target.value)}
     />

     <button type="submit">Signup</button>

     {error && <p>{error}</p>}
   </form>
 );

}

export default Signup
