import React from "react";
import "./Hiring.css";

function Hiring() {
    return (
        <div className="hiring-container">
            {/* Hero Section */}
            <section className="hiring-hero">
                <h1>Strategic Talent<br/>
                    Acquisition</h1>
            </section>

            <div className="divider"></div>

            {/* Services Section */}
            <div className="hiring-services">
                {/* Contract Hiring */}
                <div className="hiring-card contract-hiring">
                    <div className="card-header">
                        <div className="card-icon">
                            <span className="icon">📋</span>
                        </div>
                        <h2>Contract Hiring</h2>
                    </div>
                    <p className="service-description">Flexible contract-based hiring solutions for project-specific needs and short-term requirements.</p>

                    <div className="features-table">
                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">📊</span>
                                <span className="feature">Project-Based</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">💰</span>
                                <span className="benefit">Reduced Overhead</span>
                            </div>
                        </div>

                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">⏱️</span>
                                <span className="feature">Flexible Duration</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">🔄</span>
                                <span className="benefit">Flexibility</span>
                            </div>
                        </div>

                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">👨‍💼</span>
                                <span className="feature">Skilled Professionals</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">🎯</span>
                                <span className="benefit">Specialized Skills</span>
                            </div>
                        </div>

                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">⚡</span>
                                <span className="feature">Quick Deployment</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">📉</span>
                                <span className="benefit">Cost Control</span>
                            </div>
                        </div>
                    </div>

                    <div className="card-footer">
                        <div className="duration">
                            <span className="duration-icon">⏰</span>
                            <div className="duration-content">
                                <span className="duration-label">Duration</span>
                                <span className="duration-value">1-12 months</span>
                            </div>
                        </div>

                        <div className="action-buttons">
                            <button className="explore-btn">
                                <span className="btn-icon">🔍</span>
                                Explore more
                            </button>
                            <button className="schedule-btn">
                                <span className="btn-icon">📞</span>
                                Schedule Call
                            </button>
                        </div>
                    </div>
                </div>

                {/* Direct Hire */}
                <div className="hiring-card direct-hire">
                    <div className="card-header">
                        <div className="card-icon">
                            <span className="icon">👔</span>
                        </div>
                        <h2>Direct Hire</h2>
                    </div>
                    <p className="service-description">Permanent placement services connecting you with top-tier talent for long-term growth.</p>

                    <div className="features-table">
                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">🏢</span>
                                <span className="feature">Permanent Placement</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">📈</span>
                                <span className="benefit">Long-Term Growth</span>
                            </div>
                        </div>

                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">🤝</span>
                                <span className="feature">Cultural Fit</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">🛡️</span>
                                <span className="benefit">Team Stability</span>
                            </div>
                        </div>

                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">🧠</span>
                                <span className="feature">Skill Assessment</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">🏛️</span>
                                <span className="benefit">Company Culture</span>
                            </div>
                        </div>

                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">✅</span>
                                <span className="feature">Background Verification</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">💎</span>
                                <span className="benefit">Investment in Talent</span>
                            </div>
                        </div>
                    </div>

                    <div className="card-footer">
                        <div className="duration">
                            <span className="duration-icon">∞</span>
                            <div className="duration-content">
                                <span className="duration-label">Duration</span>
                                <span className="duration-value">Permanent</span>
                            </div>
                        </div>

                        <div className="action-buttons">
                            <button className="explore-btn">
                                <span className="btn-icon">🔍</span>
                                Explore more
                            </button>
                            <button className="schedule-btn">
                                <span className="btn-icon">📞</span>
                                Schedule Call
                            </button>
                        </div>
                    </div>
                </div>

                {/* Staff Augmentation */}
                <div className="hiring-card staff-augmentation">
                    <div className="card-header">
                        <div className="card-icon">
                            <span className="icon">🚀</span>
                        </div>
                        <h2>Staff Augmentation</h2>
                    </div>
                    <p className="service-description">Scale your team quickly with our vetted professionals who integrate seamlessly with your existing workforce.</p>

                    <div className="features-table">
                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">🔗</span>
                                <span className="feature">Team Integration</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">💥</span>
                                <span className="benefit">Immediate Impact</span>
                            </div>
                        </div>

                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">📊</span>
                                <span className="feature">Scalable Solution</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">⚖️</span>
                                <span className="benefit">Scalability</span>
                            </div>
                        </div>

                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">🎓</span>
                                <span className="feature">Quick Onboarding</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">💲</span>
                                <span className="benefit">Cost Effective</span>
                            </div>
                        </div>

                        <div className="table-row">
                            <div className="features-col">
                                <span className="feature-icon">👁️</span>
                                <span className="feature">Skill Monitoring</span>
                            </div>
                            <div className="benefits-col">
                                <span className="benefit-icon">🌈</span>
                                <span className="benefit">Skill Diversity</span>
                            </div>
                        </div>
                    </div>

                    <div className="card-footer">
                        <div className="duration">
                            <span className="duration-icon">📅</span>
                            <div className="duration-content">
                                <span className="duration-label">Duration</span>
                                <span className="duration-value">3+ months</span>
                            </div>
                        </div>

                        <div className="action-buttons">
                            <button className="explore-btn">
                                <span className="btn-icon">🔍</span>
                                Explore more
                            </button>
                            <button className="schedule-btn">
                                <span className="btn-icon">📞</span>
                                Schedule Call
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hiring;