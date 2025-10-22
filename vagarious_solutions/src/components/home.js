import React from "react";
import "./home.css";

import backgroundImage from "../images/backgroun2.jpg"; 
import software from "../images/sooftware.jpeg";
import staffing from "../images/staffing.jpeg";
import image from "../images/main.webp";
import address from "../images/image.png";

function Home() {
  return (
    <>
    <section
      className="section fade-in home"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        
        backgroundSize: "cover",
        backgroundPosition: "centre",
        height: "80vh",
        borderBottom: "400px",
        width:"1205px"
        
        
         
         
      }}
    >
      <div className="hero-content">
        <h1>Welcome to Vagarious Solutions</h1>
        <p>Empowering businesses with next-generation technology solutions</p>
        <button className="cta-btn">Learn More</button>
      </div>


    </section>
    <div class = "secondhome">
        <h1 className="company-title">VAGARIOUS SOLUTIONS</h1>
        <p className="company-description">
          At<strong>Vagarious Solutions</strong> we combine innovation and expertise
          to deliver world-class technology services. Our goal is to help
          businesses adapt, evolve, and grow in the digital era. We specialize in
          software development, AI-driven automation, and staffing
          providing end-to-end solutions that transform ideas into reality.
        </p>
        <p className="image">
        <img src={image} alt="vagarious solutions" />
        </p>
        <p className="company-description">
          At Vagarious Solutions, we specialize in delivering tailored solutions in two key areas:
        </p>

       
    </div>
    <div className="service">
      <h2><strong>Software Development</strong> </h2>
      <p>
        We design and develop custom software solutions to help businesses streamline operations,
        enhance productivity, and achieve their digital goals. From web and mobile applications
        to enterprise software, our team ensures scalable and high-quality results.
      </p>
      <img src={software} alt="Software Development" className="service-image" />
    </div>
  
    <div className="staffing">
      <h2><strong>Staffing</strong> </h2>
      <p>
        We provide expert IT staffing solutions, connecting organizations with highly
        skilled professionals for short-term projects or long-term roles. Our focus is
        on matching the right talent with the right opportunity to drive business success.
 
      </p>
      <img src={staffing} alt="staffing" className="service-image" />
    
    </div>
    <div className="address">
      <img src={address} alt="address" className="address-image" />

    </div>
    
    </>
    
  
  );
}

export default Home;
