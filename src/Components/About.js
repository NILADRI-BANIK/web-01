import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-section">
      {/* Founder Cards */}
      <h1 className="about-heading">
        Helping tech leaders <span>find the exact talent</span> they need.
      </h1>

      <div className="founder-cards">
        <div className="card">
          <img src="https://media.istockphoto.com/id/2042540731/photo/successful-businesswoman-portrait.jpg?s=612x612&w=0&k=20&c=wGC1ix5qcXdAYdPKNdvhmUWN7NPSJlndh2sV4FK5fls=" alt="Jerry Devon" />
          <h3>Jerry Devon</h3>
          <p>
            "Lorem ipsum dolor sit amet consectetur. A egestas lorem ipsum dolor
            sit amet consectetur."
          </p>
        </div>

        <div className="card highlight">
          <img src="https://www.shutterstock.com/image-photo/confident-middle-aged-business-man-260nw-2516789501.jpg" alt="Mary Johnson" />
          <h3>Mary Johnson</h3>
          <p>
            "Lorem ipsum dolor sit amet consectetur. A egestas lorem ipsum dolor
            sit amet consectetur."
          </p>
        </div>

        <div className="card">
          <img src="https://media.istockphoto.com/id/1182967311/photo/confident-smiling-young-african-businessman-looking-at-camera-in-office.jpg?s=612x612&w=0&k=20&c=OIKWgJqGRsU12EhryxZOpqKQ2eBd_buxLfqYHhh42_4=" alt="Bobby Johnson" />
          <h3>Bobby Johnson</h3>
          <p>
            "Lorem ipsum dolor sit amet consectetur. A egestas lorem ipsum dolor
            sit amet consectetur."
          </p>
        </div>
      </div>

      <button className="contact-btn">Contact Us</button>

      {/* Values Section */}
      <div className="values-section">
        <h2>
          Values <span>Of Acrosstek</span>
        </h2>
        <div className="values">
          <div className="value-circle blue">S</div>
          <div className="value-circle orange">C</div>
          <div className="value-circle green">O</div>
          <div className="value-circle yellow">P</div>
          <div className="value-circle sky">E</div>
        </div>
        <div className="value-details">
          <div>
            <h4>Speed and Efficiency</h4>
            <p>We hire fast, deliver faster.</p>
          </div>
          <div>
            <h4>Client-Centricity and Trust</h4>
            <p>Your goals, our priority</p>
          </div>
          <div>
            <h4>Opportunity and Growth</h4>
            <p>Your goals, our priority</p>
          </div>
          <div>
            <h4>Pan Global with Local Expertise</h4>
            <p>Building global reach with local expertise</p>
          </div>
          <div>
            <h4>Excellence and Innovation</h4>
            <p>Delivering quality in our results</p>
          </div>
        </div>
        <button className="partner-btn">Partner With Us</button>
      </div>
    </div>
  );
}

export default About;
