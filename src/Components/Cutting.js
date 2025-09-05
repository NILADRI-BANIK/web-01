import React from "react";
import "./Cutting.css";

function Cutting() {
  // Direct image URLs (replace these with your actual image URLs if available)
  const imageUrls = {
    websiteDev: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=400&h=300&fit=crop",
    mobileApp: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    aiMl: "https://images.unsplash.com/photo-1677442135135-416f8aa26a5b?w=400&h=300&fit=crop",
    cloud: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop",
    wordpress: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=400&h=300&fit=crop",
    uiUx: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop"
  };

  // Function to handle image loading errors
  const handleImageError = (e, serviceType) => {
    console.warn(`Image for ${serviceType} failed to load, using placeholder`);
    // No need to set fallback as we're already using placeholder URLs
  };

  return (
    <div className="cutting-container">
      {/* Hero Section */}
      <section className="cutting-hero">
        <h1>Cutting-Edge Development Solutions</h1>
        <p>Transform your ideas into powerful digital solutions with our expert development team.</p>
      </section>

      <div className="divider"></div>

      {/* Services Grid */}
      <div className="services-grid">
        {/* Website Development */}
        <div className="service-card">
          <div className="service-image">
            <img 
              src={imageUrls.websiteDev} 
              alt="Website Development"
              onError={(e) => handleImageError(e, "Website Development")}
            />
          </div>
          <div className="service-content">
            <h2>Website Development</h2>
            <p>Creating responsive, scalable websites optimized for performance, security, and user experience.</p>
            <div className="pricing">
              <span className="price">Start From $5000</span>
              <span className="pricing-type">Project-based pricing</span>
            </div>
            <div className="features">
              <h3>Responsive Design</h3>
              <ul>
                <li>• <strong>SEO Optimised</strong></li>
                <li>• <strong>Fast Loading</strong></li>
                <li>• <strong>Secure</strong></li>
              </ul>
            </div>
            <div className="action-buttons">
              <button className="learn-more">Learn More</button>
              <button className="connect">Lets Connect</button>
            </div>
          </div>
        </div>

        {/* Mobile App Development */}
        <div className="service-card">
          <div className="service-image">
            <img 
              src={imageUrls.mobileApp} 
              alt="Mobile App Development"
              onError={(e) => handleImageError(e, "Mobile App Development")}
            />
          </div>
          <div className="service-content">
            <h2>Mobile App Development</h2>
            <p>Designing and developing intuitive mobile applications with cross-platform compatibility and seamless user interfaces.</p>
            <div className="pricing">
              <span className="price">Start From $15000</span>
              <span className="pricing-type">Project-based pricing</span>
            </div>
            <div className="features">
              <h3>iOS & Android</h3>
              <ul>
                <li>• <strong>Cross-Platform</strong></li>
                <li>• <strong>Active Performance</strong></li>
                <li>• <strong>User Friendly</strong></li>
              </ul>
            </div>
            <div className="action-buttons">
              <button className="learn-more">Learn More</button>
              <button className="connect">Lets Connect</button>
            </div>
          </div>
        </div>

        {/* AI-ML Development */}
        <div className="service-card">
          <div className="service-image">
            <img 
              src={imageUrls.aiMl} 
              alt="AI-ML Development"
              onError={(e) => handleImageError(e, "AI-ML Development")}
            />
          </div>
          <div className="service-content">
            <h2>AI-ML Development</h2>
            <p>Implementing AI and machine learning solutions for data-driven decision-making and predictive analytics.</p>
            <div className="pricing">
              <span className="price">Start From $25000</span>
              <span className="pricing-type">Project-based pricing</span>
            </div>
            <div className="features">
              <h3>Machine Learning</h3>
              <ul>
                <li>• <strong>Predictive Analytics</strong></li>
                <li>• <strong>Data Processing</strong></li>
                <li>• <strong>AI Integration</strong></li>
              </ul>
            </div>
            <div className="action-buttons">
              <button className="learn-more">Learn More</button>
              <button className="connect">Lets Connect</button>
            </div>
          </div>
        </div>

        {/* Cloud Solutions */}
        <div className="service-card">
          <div className="service-image">
            <img 
              src={imageUrls.cloud} 
              alt="Cloud Solutions"
              onError={(e) => handleImageError(e, "Cloud Solutions")}
            />
          </div>
          <div className="service-content">
            <h2>Cloud Solutions</h2>
            <p>Comprehensive cloud infrastructure setup, migration, and management services.</p>
            <div className="pricing">
              <span className="price">Start From $8,000</span>
              <span className="pricing-type">Project-based pricing</span>
            </div>
            <div className="features">
              <h3>AWS/Azure/GCP</h3>
              <ul>
                <li>• <strong>Migration</strong></li>
                <li>• <strong>Security</strong></li>
                <li>• <strong>Scalability</strong></li>
              </ul>
            </div>
            <div className="action-buttons">
              <button className="learn-more">Learn More</button>
              <button className="connect">Lets Connect</button>
            </div>
          </div>
        </div>

        {/* WordPress Development */}
        <div className="service-card">
          <div className="service-image">
            <img 
              src={imageUrls.wordpress} 
              alt="WordPress Development"
              onError={(e) => handleImageError(e, "WordPress Development")}
            />
          </div>
          <div className="service-content">
            <h2>WordPress Development</h2>
            <p>Custom WordPress solutions including plugins, themes, and complete website development.</p>
            <div className="pricing">
              <span className="price">Start From $3,500</span>
              <span className="pricing-type">Project-based pricing</span>
            </div>
            <div className="features">
              <h3>Custom Items</h3>
              <ul>
                <li>• <strong>Plugin Development</strong></li>
                <li>• <strong>Maintenance</strong></li>
                <li>• <strong>Security</strong></li>
              </ul>
            </div>
            <div className="action-buttons">
              <button className="learn-more">Learn More</button>
              <button className="connect">Lets Connect</button>
            </div>
          </div>
        </div>

        {/* UI/UX Designing */}
        <div className="service-card">
          <div className="service-image">
            <img 
              src={imageUrls.uiUx} 
              alt="UI/UX Designing"
              onError={(e) => handleImageError(e, "UI/UX Designing")}
            />
          </div>
          <div className="service-content">
            <h2>UI/UX Designing</h2>
            <p>Creating intuitive and engaging user interfaces with exceptional user experience design.</p>
            <div className="pricing">
              <span className="price">Start From $3,000</span>
              <span className="pricing-type">Project-based pricing</span>
            </div>
            <div className="features">
              <h3>User Research</h3>
              <ul>
                <li>• <strong>Wireframing</strong></li>
                <li>• <strong>Prototyping</strong></li>
                <li>• <strong>Testing</strong></li>
              </ul>
            </div>
            <div className="action-buttons">
              <button className="learn-more">Learn More</button>
              <button className="connect">Lets Connect</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cutting;