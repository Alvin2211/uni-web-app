"use client"
import React from "react";
import './uploadresultbutton.css'; // Assuming you have a CSS file for styling

import { useRouter } from 'next/navigation';

const UploadResultButton = () => {
    const router= useRouter();

    const handleclick = () =>{
        router.push('/result'); // Navigate to the result page when the button is clicked
    }
  return (
    <div className="result-button">
      <button onClick={handleclick} className="bg-blue-600 hover:bg-blue-800 transition-all duration-200 text-white px-6 py-10  h-12 w-40 rounded-xl text-xl hover:shadow-lg">
        Upload Result
      </button>
    </div>
  );
};

export default UploadResultButton;
