
import React from "react";
import "./header.css"; 
import logo from "../images/vagarious.png"; 

function Header({ onMenuClick }) {
    return (
        <header>
            <div className="logo">
                <img src={logo} alt="Vagarius Solutions Logo" style={{ height: "50px",filter: "brightness(0) invert(1)" }} />
            </div>
            <nav>
                <ul id="menu">
                    <li><button onClick={() => onMenuClick("home")}>Home</button></li>
                    <li><button onClick={() => onMenuClick("aboutus")}>About Us</button></li>
                    <li><button onClick={() => onMenuClick("services")}>Services</button></li>
                    <li><button onClick={() => onMenuClick("careers")}>Careers</button></li>
                    <li><button onClick={() => onMenuClick("contact")}>Contact us</button></li>
                    <li><button onClick={() => onMenuClick("apply")}>Apply Here</button></li>
                </ul>
                
            </nav>
        </header>
    );
}

export default Header;
