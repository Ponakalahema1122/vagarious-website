
import React from 'react';
import seoImg from '../images/digital.jpeg'; // Replace with your SEO image
import './seo.css';

function SEO() {
    return (
        <div className="seo-container">
            
            <h1 className="seo-title">SEO & Digital Marketing</h1>

        
            <div className="seo-section">
                <div className="seo-text">
                    <p>
                        At <strong>Vagarious Solutions Pvt. Ltd</strong>, our SEO and digital marketing strategies are designed to maximize your online visibility and drive measurable results. We focus on creating campaigns that connect with your target audience, boost engagement, and improve your search engine rankings. From on-page optimization to advanced analytics and paid advertising, our solutions are tailored to meet the unique needs of your business. Our team of experts combines creativity, technology, and data-driven insights to ensure your brand stands out in the crowded digital landscape, attracting more customers and generating higher ROI.
                    </p>
                </div>
                <div className="seo-image">
                    <img src={seoImg} alt="SEO & Digital Marketing Illustration" />
                </div>
            </div>
        </div>
    );
}

export default SEO;
