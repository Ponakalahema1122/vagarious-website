import React from "react";

import "./careers.css";

function careers() {
  return (
    <section className="section fade-in">
      <h2>Careers</h2>
      <p>Join our passionate team building the future together!</p>
      <form className="career-form">
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email Address" required />
        <input type="text" placeholder="Position Applying For" required /><br />
        <button type="submit">Submit Application</button>
      </form>
    </section>
  );
}

export default careers;