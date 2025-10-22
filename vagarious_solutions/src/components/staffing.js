
/*import React from 'react';

function Staffing(){
    return (
        <>
        <div>
            <h1><center>Best Staffing Industry in Hyderabad</center></h1>
        </div>
        <div>

        </div>
        </>

    )

}
export default Staffing;*/
import React from 'react';
import './staffing.css'; 
import staffing from '../images/staffing.jpeg';


function Staffing() {
  return (
    <section className="staffing-section">

      {/* Centered Page Title */}
      <div className="staffing-header">
        <h1>Best Staffing Industry in Hyderabad</h1>
      </div>

      {/* Two-column Content Section */}
      <div className="staffing-container">
        
        {/* Left Side — Text */}
        <div className="staffing-text">
          <h2>Why Us?</h2>
          <p>
            At Vagarious Solutions, we are committed to creating efficient and seamless sourcing strategies 
            that meet our clients’ unique needs. Our consistent delivery of quality and speed has earned us 
            exceptional recognition in the industry. As a trusted leader in providing talent solutions across 
            IT and non-IT sectors, we help organizations enhance their recruitment processes by connecting 
            them with top-performing and highly skilled professionals for specialized roles.
          </p>

          <p>
            With strong industry expertise and access to a vast pool of qualified talent, we excel at aligning 
            the right skills with the right opportunities and organizational culture. Our expert teams, with 
            years of experience in their respective domains, ensure that every candidate we select is the perfect 
            fit for our clients’ specific requirements.
          </p>
        </div>

        {/* Right Side — Image */}
        <div className="staffing-image">
          <img src={ staffing}alt="Staffing illustration" />
        </div>
      </div>

    </section>
  );
}

export default Staffing;
