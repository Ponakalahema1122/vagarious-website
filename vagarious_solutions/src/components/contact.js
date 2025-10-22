import React from "react";
import "./contact.css";

function contact() {
  return (
    <section className="section fade-in">
      <h2>Contact Us</h2>
      <p>We’d love to hear from you. Send your queries or ideas below.</p>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea><br />
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default contact;