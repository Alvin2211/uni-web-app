
import React from 'react';
import './LoginModal.css'; 
import axios from 'axios';


const LoginModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop form from reloading page

    const data = new FormData(e.target);
    const email = data.get('email');
    const password = data.get('password');

   try {
    const response = await axios.post('/api/login', {
      email,
      password,
    });

    console.log(response.data); // server response

    alert("Login successful!");
    onClose(); // close the modal
    // localStorage.setItem('user', JSON.stringify(response.data)); // optional

  } catch (error) {
    console.error("Login error:", error);
    if (error.response) {
      alert(error.response.data.msg || "Login failed.");
    } else {
      alert("Something went wrong.");
    }
  }
};


  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">email</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" required />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
