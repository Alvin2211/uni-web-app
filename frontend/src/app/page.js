
import React from 'react';
import Navbar from './navbar';
import ImageSlider from './ImageSlider';
import About_us from './about_us';
import Syllabus from './syllabus';
import Footer from './footer';

import UploadResultButton from './uploadresultbutton.jsx'; // Importing UploadResultButton component  
import './globals.css'; // Importing global styles

function App() {
  return (
    <div className=' '>
      <Navbar />
      <ImageSlider />
      <div style={{ padding: '2vh' }}>

      </div>


      <About_us />
      <Syllabus />

      <div className=" mt-10 mb-10  ">
        <UploadResultButton />
      </div>



      <Footer />
    </div>
  );
}

export default App;


