
"use client";

import React, { useState } from 'react';
import './navbar.css';
import LoginModal from './LoginModal'; // path to modal component
import RegisterModal from './RegisterModal';
import AdmissionForm from './AdmissionForm';

const Navbar = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showregister, setShowregister] = useState(false);
  const [showAdmissionForm, setShowAdmissionForm] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <div className="head">
            <img className="h-40 w-30" src="/mait.jpg" alt="" />
          </div>
          <div className='head1'>
            <p className='p-0 m-0'>MAHARAJA AGRASEN INSTITUTE OF TECHNOLOGY</p>
          </div>
        </div>

        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#">College</a></li>
          <li><a href="#">Contact</a></li>
          
        </ul>

        <ul className="login-links">
          <li><a href="#" onClick={(e) => {
              e.preventDefault();
              setShowregister(true);
            }}>Register</a></li>

          <li>
            <a href="#" onClick={(e) => {
              e.preventDefault();
              setShowLogin(true);
            }}>Log-in</a>
          </li>
          <li>
            <a href="#" onClick={(e) => {
              e.preventDefault();
              setShowAdmissionForm(true);
            }}>Admission Form</a>
          </li>
          <li><a href="#">Download</a></li>
        </ul>

        {/* <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#">College</a></li>
          <li><a href="#">Contact</a></li>
        </ul> */}
      </nav>

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
      <RegisterModal isOpen={showregister} onClose={() => setShowregister(false)} />
      <AdmissionForm isOpen={showAdmissionForm} onClose={() => setShowAdmissionForm(false)} />
    </>
  );
};

export default Navbar;
