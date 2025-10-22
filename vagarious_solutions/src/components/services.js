import React from "react"
import "./services.css"; 



function Services({ onMenuClick ,onMenuClickMobile,onMenuClickDigital,onMenuClickStaffing}) {
    return (
        <section className = "section fade-in">
            <h2>Our Services</h2>
            <div className = "service-container">
                <div className="service-card">
                    <h3>Web Development</h3>
                    <p>We build responsive,modern websites for your businesses.</p>
                    <button className="services-button" onClick={onMenuClick}> View Open Jobs </button>
                   
                   
             


                   
                    
                </div>
                <div className="service-card">
                    <h3>Mobile Application Development</h3>
                    <p>Custom software to improve your company's efficiency</p>
                    <button className="services-button" onClick={onMenuClickMobile}>  View MobileApp</button>

                   
                    
                </div>
                <div className="service-card">
                    <h3>Digital Marketing</h3>
                    <p>Grow your brand with targeted online startegies.</p>
                    <button className="services-button" onClick={onMenuClickDigital}>  View Digital</button>

                </div>
                <div className="service-card">
                    <h3>Software Development</h3>
                    <p>Scalable and secure software for your goals</p>

                </div>
                <div className="service-card">
                    <h3>Staffing</h3>
                    <p>Connecting companies with the top professionals</p>
                    <button className="services-button" onClick={onMenuClickStaffing}>  View Staffing</button>

                </div>
            </div>
        </section>
    );
}
export default Services;