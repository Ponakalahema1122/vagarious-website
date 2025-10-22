
// components/jobs.js

/*import React from 'react';
import './jobs.css'; 
import teamPhoto from '../images/web.jpeg';
import web from '../images/front.png';


function Jobs() { 
    return (
    <>
        <div className="job-application-container">
            <h1>Creating Scalable Solutions for Global Challenges</h1>
            
            
            <img src={teamPhoto} alt="Our web development team" className="job-detail-image" />

            <p></p>
            <p class ="job-description" >
                We’re looking for software engineers who are passionate about <strong>inventing, building, and sometimes breaking things</strong> to make them <strong>faster, easier, better, and more cost-effective</strong>. If you thrive on <strong>solving highly complex problems</strong> and aspire to <strong>impact billions of lives globally</strong>, Amazon is the place for you. Here, you’ll collaborate with some of the <strong>best minds in technology</strong>, continuously <strong>learn and grow</strong>, and take on <strong>challenges that excite and inspire</strong>. Your work will have a <strong>meaningful impact</strong>, improving lives and making the world a better place, all while enjoying <strong>competitive pay and benefits</strong> 
                that support your best life. <strong>Come build the future with us.</strong>

            </p>
        
        </div>
        <div class = "web">
            <strong>Web Designing and Development</strong>
            <p>At Vagarious Solutions Pvt. Ltd, we believe that a well-designed website
                 should deliver tangible results for your business. We don’t just create websites that look appealing—we design them to drive real value and measurable benefits. Whether your current site isn’t converting or you’re looking to establish a strong online presence, we’re here to help.

                           Our web design approach is focused on your business goals, ensuring you 
                        achieve maximum ROI. From refreshing your existing site to designing and developing a completely new website, our award-winning design team has the expertise to bring your vision to life.

                       We make the web design process simple and collaborative. We see ourselves as your design partner,
                    working closely with you to ensure your brand identity shines through. By taking this approach, we create websites that are not only visually striking but also 
                    highly engaging and effective—helping your business succeed online.</p>

        </div>
    
        <div class="web-image">
            <img src="web" alt="Web Design Illustration">
        </div>
    </>
    );
}

export default Jobs; */
// components/jobs.js

import React from 'react';

import './jobs.css'; 
import teamPhoto from '../images/web.jpeg';
import web from '../images/front.png';

function Jobs() { 
    return (
        <>
            <div className="job-application-container">
                <h1>Creating Scalable Solutions for Global Challenges</h1>
                
                <img src={teamPhoto} alt="Our web development team" className="job-detail-image" />

                <p className="job-description">
                    We’re looking for software engineers who are passionate about <strong>inventing, building, and sometimes breaking things</strong> to make them <strong>faster, easier, better, and more cost-effective</strong>. If you thrive on <strong>solving highly complex problems</strong> and aspire to <strong>impact billions of lives globally</strong>, Amazon is the place for you. Here, you’ll collaborate with some of the <strong>best minds in technology</strong>, continuously <strong>learn and grow</strong>, and take on <strong>challenges that excite and inspire</strong>. Your work will have a <strong>meaningful impact</strong>, improving lives and making the world a better place, all while enjoying <strong>competitive pay and benefits</strong> that support your best life. <strong>Come build the future with us.</strong>
                </p>
            </div>

            {/* Web Design Section */}
            <div className="web-section">
                <div className="web-text">
                    <strong>Web Designing and Development</strong>
                    <p>
                        At Vagarious Solutions Pvt. Ltd, we believe that a well-designed website should deliver tangible results for your business. We don’t just create websites that look appealing—we design them to drive real value and measurable benefits. Whether your current site isn’t converting or you’re looking to establish a strong online presence, we’re here to help.
                    </p>
                    <p>
                        Our web design approach is focused on your business goals, ensuring you achieve maximum ROI. From refreshing your existing site to designing and developing a completely new website, our award-winning design team has the expertise to bring your vision to life.
                    </p>
                    <p>
                        We make the web design process simple and collaborative. We see ourselves as your design partner, working closely with you to ensure your brand identity shines through. By taking this approach, we create websites that are not only visually striking but also highly engaging and effective—helping your business succeed online.
                    </p>
                </div>
                <div className="web-image">
                    <img src={web} alt="Web Design Illustration" />
                </div>
            </div>
        </>
    );
}

export default Jobs;
