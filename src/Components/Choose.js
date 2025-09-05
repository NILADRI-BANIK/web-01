import React from 'react';
import './Choose.css';

const Choose = () => {
    const features = [
        {
            id: 1,
            title: "Scalable Solutions",
            icon: "↔️",
            description: "Architect solutions that grow with your business, from startup MVP to enterprise-scale applications handling millions of users."
        },
        {
            id: 2,
            title: "Expert Team",
            icon: "👥",
            description: "150+ certified professionals with deep expertise across technologies, ensuring top-tier quality in every project."
        },
        {
            id: 3,
            title: "Custom Branding",
            icon: "🎨",
            description: "White-label solutions and custom branding that perfectly aligns with your brand identity and business objectives."
        },
        {
            id: 4,
            title: "24/7 Support",
            icon: "🛡️",
            description: "Round-the-clock technical support and maintenance to ensure your solutions run smoothly without interruption."
        },
        {
            id: 5,
            title: "Cost-Effective",
            icon: "💰",
            description: "Premium quality solutions at competitive rates, ensuring maximum value for your investment across all business sizes."
        },
        {
            id: 6,
            title: "Agile Delivery",
            icon: "⚡",
            description: "Flexible development approach with regular updates, transparent communication, and rapid iteration cycles."
        }
    ];

    // Scroll animation effect
    React.useEffect(() => {
        const handleScroll = () => {
            const features = document.querySelectorAll('.choose-feature');
            
            features.forEach(feature => {
                const featureTop = feature.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                if (featureTop < windowHeight * 0.85) {
                    feature.classList.add('visible');
                }
            });
        };

        // Initial check
        handleScroll();
        
        // Listen for scroll events
        window.addEventListener('scroll', handleScroll);
        
        // Clean up
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <section className="choose-container">
            <div className="choose-header">
                <h2 className="choose-title">Why Choose Us?</h2>
                <p className="choose-subtitle">
                    Discover what makes us the preferred technology partner for businesses worldwide
                </p>
                <div className="choose-divider"></div>
            </div>
            
            <div className="choose-features">
                {features.map(feature => (
                    <div key={feature.id} className="choose-feature">
                        <div className="feature-header">
                            <h3 className="feature-title">
                                <span className="feature-icon">{feature.icon}</span>
                                {feature.title}
                            </h3>
                        </div>
                        <div className="feature-content">
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Choose;