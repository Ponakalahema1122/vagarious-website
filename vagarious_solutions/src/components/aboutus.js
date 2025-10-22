import React from "react";
import "./aboutus.css";

import office from "../images/office.jpg"; 

function aboutus() {
  return (
    <section
      className="about-section"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${office.jpg})`,
      }}
    >
      <div className="about-container">
        <h2 className="about-title">About Us</h2>
        <p className="about-subtitle">
          Empowering businesses with innovative IT solutions and top-tier talent.
        </p>

        <div className="about-content">
          <p>
            <strong>Vagarious Solutions</strong> is a solitary point IT Staffing and Software
            solutions provider from ready to plug and play. We pride ourselves on identifying
            challenges quickly and designing strategies to address them — always keeping our
            clients’ needs and minimal disruption in mind.
          </p>

          <p>
            Founded in <strong>June 2019</strong> in Hyderabad, our mission is to help businesses
            achieve their goals efficiently. We deliver services that drive productivity, efficiency,
            and profitability for our clients.
          </p>

          <p>
            <strong>Competitiveness and Quality</strong> are the cornerstones of Vagarious Solutions.
            Our expertise spans IT staffing, software development, and consulting, enabling us to
            provide end-to-end solutions that align with our clients’ unique business objectives.
          </p>

          <p>
            From <strong>Planning</strong> and <strong>Consulting</strong> to
            <strong> Value Analysis</strong> and customized IT services, we bring innovation and
            excellence to every project we undertake.
          </p>
        </div>
      </div>
    </section>
  );
}

export default aboutus;
