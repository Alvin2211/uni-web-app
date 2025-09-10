


// import React from 'react';
// import './RegisterModal.css';

// const RegisterModal = ({ isOpen, onClose }) => {
//   if (!isOpen) return null;

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const data = new FormData(e.target);
//     const name = data.get('name');
//     const email = data.get('email');
//     const password = data.get('password');
//     const confirm = data.get('confirm');

//     if (password !== confirm) {
//       alert("Passwords do not match!");
//       return;
//     }
    
//     alert("Registration successful!");
//     // Submit the form or send to backend here
//   };

//   return (
//     <div className="modal-backdrop" onClick={onClose}>
//       <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//         <button className="close-btn" onClick={onClose}>×</button>
//         <h2>Registration</h2>
//         <form onSubmit={handleSubmit}>
//           <input name="name" type="text" placeholder="Full Name" required />
//           <input name="email" type="email" placeholder="Set UserID" required />
//           <input name="password" type="password" placeholder="Set Password" required />
//           <input name="confirm" type="password" placeholder="Confirm Password" required />
//           <button type="submit">Register</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default RegisterModal;



import React from 'react';
import './RegisterModal.css';

const RegisterModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const name = data.get('name');
    const email = data.get('email');
    const password = data.get('password');
    const confirm = data.get('confirm');

    if (password !== confirm) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const result = await response.json();

      if (response.ok) {
        alert("Registration successful!");
        onClose(); // close modal on success
      } else {
        console.log("Backend response:", result);
        alert(result.message || "Registration failed.");
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Registration</h2>
        <form onSubmit={handleSubmit}>
          <input name="name" type="text" placeholder="Full Name" required />
          <input name="email" type="email" placeholder="Enter email id" required />
          <input name="password" type="password" placeholder="Set Password" required />
          <input name="confirm" type="password" placeholder="Confirm Password" required />
          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
};

export default RegisterModal;

