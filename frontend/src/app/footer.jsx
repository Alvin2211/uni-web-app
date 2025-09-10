import React from "react";
import './footer.css';

const Footer = () => {
    return(
        <div className="mt-50">    
            <div className="footer_container">
                <div className="links_container">
                    <p className="text-xl font-bold">Quick Links</p>
                    <ul className="links">
                        <li><a href="#">link1</a></li>
                        <li><a href="#">link1</a></li>
                        <li><a href="#">link1</a></li>
                        <li><a href="#">link1</a></li>
                        <li><a href="#">link1</a></li>     
                    </ul>                 
                </div>
                
                <div className="contact_container gap-5">
                    <p className="text-xl font-bold">Reach out</p>
                
                    <div className="flex gap-5">
                            <img className="w-8 h-8 " src="\tel.webp" alt="" />
                            <ul className="contact">
                                <li> 91-8512895272</li>
                            </ul>   
                     </div>
                     <div className="flex gap-5">
                        <img className="w-8 h-8" src="\mail.jpg" alt="" />
                        <ul className="contact">
                            <li>mait@mait.ac.in</li>
                        </ul>
                    </div>
                    <div className="flex gap-5">
                        <img className="w-8 h-8" src="\loc.png" alt="" />
                        <ul className="contact">
                            <li>Maharaja Agrasen Institute of Technology
                                PSP Area, Plot No-1,
                                Sector-22,
                                Rohini,
                                Delhi-110086
                                INDIA
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="map_container">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3498.9944964732854!2d77.0635154747551!3d28.71971048011784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d068dbf44ecd7%3A0xc4ce5551f8ac8360!2sMaharaja%20Agrasen%20Institute%20Of%20Technology(MAIT)!5e0!3m2!1sen!2sin!4v1750147612568!5m2!1sen!2sin" 
                    width="300"
                     height="300" 
                    style={{border:0}} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade">

                    </iframe>
                </div>
                <div className="rights_container">
                    Maharaja Agrasen Institute of Technology, New Delhi 1999-2025, Powered by MATES.&#169;
                </div>
            </div>
            
        </div>
    );
};
export default Footer;