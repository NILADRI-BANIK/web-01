import React from 'react';
import './Thumbnail.css';

const Thumbnail = () => {
    return (
        <div className="thumbnail-container">
            {/* Animated Background Elements */}
            <div className="bg-decoration">
                <div className="floating-circle circle-1"></div>
                <div className="floating-circle circle-2"></div>
                <div className="floating-circle circle-3"></div>
                <div className="floating-circle circle-4"></div>
            </div>
            
            {/* Main Content Container */}
            <div className="main-content">
                {/* Circular Tech Icons Layout */}
                <div className="circular-icons-layout">
                    {/* Left Side Icons */}
                    <div className="icon-group left-icons">
                        <div className="tech-icon-wrapper" style={{'--delay': '0s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '0.5s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg" alt="Photoshop" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '1s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '1.5s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="tech-icon" />
                        </div>
                    </div>

                    {/* Right Side Icons */}
                    <div className="icon-group right-icons">
                        <div className="tech-icon-wrapper" style={{'--delay': '2s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '2.5s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg" alt="After Effects" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '3s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" alt="Sass" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '3.5s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg" alt=".NET Core" className="tech-icon" />
                        </div>
                    </div>

                    {/* Top Icons */}
                    <div className="icon-group top-icons">
                        <div className="tech-icon-wrapper" style={{'--delay': '4s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '4.5s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '5s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '5.5s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" className="tech-icon" />
                        </div>
                    </div>

                    {/* Bottom Icons */}
                    <div className="icon-group bottom-icons">
                        <div className="tech-icon-wrapper" style={{'--delay': '6s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg" alt="Illustrator" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '6.5s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '7s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" alt="Vue.js" className="tech-icon" />
                        </div>
                        <div className="tech-icon-wrapper" style={{'--delay': '7.5s'}}>
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" alt="AngularJS" className="tech-icon" />
                        </div>
                    </div>
                </div>
                
                {/* Central Content */}
                <div className="thumbnail-header">
                    <div className="img_box">
                        <img 
                            src="https://d8it4huxumps7.cloudfront.net/uploads/images/avif/header_image_circle_new.png?d=678x676" 
                            alt="Your ai talent engine" 
                            height="339" 
                            width="338" 
                            className="full-width"
                        />
                        <div className="image-glow"></div>
                    </div>
                    <h1>Tech That Transform</h1>
                    <h2>Solutions That <span className="highlight-text">Stick</span></h2>
                    <div className="subtitle">AI/ML Solutions • Cloud Solutions • Web/App Development • Performance Marketing</div>
                </div>
            </div>
            
            {/* Services Section - Now positioned below the circle content */}
            <div className="services-section">
                <div className="services-header">
                    <h2>Our <span className="services-highlight">Services</span></h2>
                    <p className="services-subtitle">Choose the perfect hiring solution for your needs</p>
                </div>
                
                <div className="services-buttons">
                    <button className="service-btn primary-btn">Hire AI Developer</button>
                    <button className="service-btn secondary-btn">Hire Interns from India</button>
                </div>
                
                <div className="services-content">
                    {/* Left Service Card */}
                    <div className="service-card left-card">
                        <h3>Hire AI Developer | Hire AI Team | Hire AI Consultant</h3>
                        <p>Connect with world-class AI developers, machine learning engineers, and data scientists. Build cutting-edge AI solutions with our pre-vetted talent pool.</p>
                        
                        <div className="service-tags">
                            <span className="tag">Machine Learning</span>
                            <span className="tag">Deep Learning</span>
                            <span className="tag">NLP</span>
                            <span className="tag">Computer Vision</span>
                        </div>
                        
                        <button className="learn-more-btn">
                            Learn More <span className="arrow">→</span>
                        </button>
                    </div>
                    
                    {/* Right Service Card */}
                    <div className="service-card right-card">
                        <h3>Hire Intern From India</h3>
                        <p>Access a pool of highly skilled, motivated interns from top Indian universities. Scale your team cost-effectively with fresh talent ready to make an impact.</p>
                        
                        <div className="service-features">
                            <span className="feature">Cost-Effective</span>
                            <span className="feature">Fresh Graduates</span>
                            <span className="feature">Quick Hiring</span>
                            <span className="feature">Full-time</span>
                        </div>
                        
                        <button className="learn-more-btn">
                            Post Requirement <span className="arrow">→</span>
                        </button>
                    </div>
                </div>
            </div>          
        </div>
    );
};

export default Thumbnail;