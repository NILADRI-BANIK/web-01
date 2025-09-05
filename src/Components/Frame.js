import React from "react";
import "./Frame.css";

function Frame() {
  return (
    <div className="frame-container">
      {/* Trusted By Industry Leaders Section */}
      <section className="trusted-section">
        <div className="trusted-content">
          <h2>Trusted By Industry Leaders</h2>
          <p className="subtitle">
            Real results that speak for our commitment to excellence
          </p>
          
          <div className="stats-grid">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Projects Delivered</p>
              <span>Successfully completed projects across industries</span>
            </div>
            
            <div className="stat-item">
              <h3>98%</h3>
              <p>Client Satisfaction</p>
              <span>Client happiness and retention rate</span>
            </div>
            
            <div className="stat-item">
              <h3>150+</h3>
              <p>Expert Developers</p>
              <span>Skilled professionals in our talent pool</span>
            </div>
            
            <div className="stat-item">
              <h3>24/7</h3>
              <p>Support Available</p>
              <span>Round-the-clock technical assistance</span>
            </div>
          </div>
          
          <div className="divider"></div>
          
          <div className="action-buttons">
            <button className="cta-button primary">View Success Stories</button>
            <button className="cta-button secondary">Hire Interns from India</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Frame;