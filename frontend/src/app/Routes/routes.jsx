// routes.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import UploadPage from './pages/UploadPage';
import Result from '../result';
import Navbar from '../navbar';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navbar />} />
      <Route path="../result.jsx" element={< Result/>} />
    </Routes>
  );
};

export default AppRoutes;
// This file defines the routes for the application using React Router.
// It includes a home page and an upload page.