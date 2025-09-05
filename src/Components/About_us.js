import React from "react";
import "./About_us.css";

function About_us() {
  return (
    <div className="aboutus-section">
      {/* Hero Talent Section */}
      <div className="talent-hero">
        <h1>
          Discover your next <span>top talent</span> <br /> with just one click.
        </h1>
        <button className="get-started-btn">Get Started</button>
        <div className="hero-avatars">
          <img src="https://static.vecteezy.com/system/resources/previews/054/511/449/non_2x/portrait-of-a-young-male-software-developer-in-his-office-photo.jpg" alt="Developer 1" />
          <img src="https://media.licdn.com/dms/image/v2/D5603AQFs0huJDsjzWw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1689827013586?e=2147483647&v=beta&t=MMdg2rWvETssjfwl47XZFqWIwUHLNpy3AzWN5KZO2Kg" alt="Developer 2" />
          <img src="https://avatars.githubusercontent.com/u/15768474?v=4" alt="Developer 3" />
        </div>
      </div>

      {/* Featured Developer Card */}
      <div className="developer-card">
        <div className="dev-info">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZHhJG9oZZJsPKAW_ABuN9aJDENdD5R0qC6Q&s"
            alt="Akshat Mittal"
            className="dev-avatar"
          />
          <div>
            <h3>Akshat Mittal</h3>
            <p>8 year Exp</p>
            <span className="role">Full-stack Developer</span>
            <span className="location">📍 Bengaluru</span>
          </div>
        </div>
        <div className="dev-details">
          <p>
            As a developer, Akshat values clean, high-quality code and takes
            responsibility seriously. He has experience working with teams of
            all sizes and excels in communication.
          </p>
          <div className="skills">
            <span>Java</span>
            <span>Node</span>
            <span>React</span>
            <span>Front-End</span>
            <span>Angular</span>
            <span>AWS</span>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/images/logo.png" alt="acrosstek logo" className="footer-logo" />
            <p>Connecting Brilliance With The Technology On Tap®</p>
          </div>
          <div className="footer-links">
            <ul>
              <li>Hire ReactJS Developer</li>
              <li>Hire Java Developer</li>
              <li>Hire dot-net Developer</li>
              <li>Hire Angular Developer</li>
            </ul>
            <ul>
              <li>Hire NodeJS Developer</li>
              <li>Hire AWS DevOps Engineer</li>
              <li>Hire Azure DevOps Engineer</li>
              <li>Hire Android Developer</li>
            </ul>
            <ul>
              <li>Hire UI/UX Designer</li>
              <li>Hire C Developer</li>
              <li>Hire C++ Developer</li>
              <li>Hire Flutter Developer</li>
            </ul>
            <ul>
              <li>Hire React Native Developer</li>
              <li>Hire ROR Developer</li>
              <li>Hire MEAN Stack Developer</li>
              <li>Hire MERN Stack Developer</li>
            </ul>
            <ul>
              <li>Hire Swift Developer</li>
              <li>Hire VueJS Developer</li>
              <li>Hire AI-ML Developer</li>
              <li>Hire QA Automation Engineer</li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-contact">
            <p>📧 contact@acrosstek.com</p>
          </div>
          <div className="footer-address">
            <p>📍 California, CA, USA - 93207</p>
            <p>📍 New Delhi, Delhi, India</p>
          </div>
        </div>

        <div className="footer-legal">
          <p>
            | Privacy Policy | Terms and Conditions | Why India? | About Company
            | Sitemap |
          </p>
          <p>© 2024 acrosstek.com All Rights Reserved.</p>
          <div className="social-icons">
            <a href="#"><img src="https://i.pinimg.com/736x/1f/a5/7d/1fa57d86b9fa042aba994b3c4a9a358c.jpg" alt="LinkedIn" /></a>
            <a href="#"><img src="https://img.freepik.com/premium-psd/facebook-transparent-icon-psd_1073073-2034.jpg?semt=ais_hybrid&w=740&q=80"/></a>
            <a href="#"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtWUEGZLaH-NPH-mjbQPv6fhU-GUZnjb4Zdw&s" alt="Twitter" /></a>
            <a href="#"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjOaH677ntPef90ERSB-myz2fSVo7mPVjjDw&s" alt="GitHub" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default About_us;
